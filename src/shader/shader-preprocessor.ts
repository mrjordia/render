import { Nullable } from '../util/nullable';
import { SAFE_LOOP } from '../constant';
import { ShaderLibrary } from './shader-library';
import { ShaderPublic } from './shader-public';

/**
 * 着色器宏定义集合（define 名称）。
 *
 * @remarks
 * 仅描述“存在性”开关：`#ifdef NAME` 判断集合是否包含名称，不支持名称-值映射；
 * 需要编译期数值常量时使用 `#{key}` 占位符配合 WGSL `const`。
 * @group 着色器
 */
export type ShaderDefineSet = Set<string>;

/** 条件编译栈帧（`#ifdef` / `#else` / `#endif` 嵌套状态）。 */
interface DefineStackFrame {
    /** 父级分支是否激活；顶层为 `true`。 */
    parentActive: boolean;
    /** 当前分支是否激活（已结合父级状态）。 */
    active: boolean;
    /** 当前层是否已遇到 `#else`；用于重复 `#else` 告警。 */
    hasElse: boolean;
}

/** 单次 `process()` 的共享预处理状态。 */
interface PreprocessState {
    /** 生效的 define 名称集合。 */
    readonly defines: ShaderDefineSet;
    /** 占位符取值来源；`null` 时缺失键按 0 替换并告警。 */
    readonly shaderPublic: Nullable<ShaderPublic>;
    /** 本次处理中已激活展开过的 include 路径（跨 include / 顶点片元拼接共享）。 */
    readonly includedFiles: Set<string>;
    /** 条件编译嵌套栈。 */
    readonly stack: DefineStackFrame[];
    /** 已生成的激活源码行。 */
    readonly output: string[];
    /** 当前 include 递归深度（用于 `SAFE_LOOP` 保护）。 */
    includeDepth: number;
    /** 是否因 include 嵌套超限而失败；失败时 `process()` 返回 `DEFAULT_SHADER`。 */
    failed: boolean;
}

/** 单次扫描的指令开关；用于区分主源码 / 包含文件与占位符注入内容。 */
interface ScanOptions {
    /** 是否允许在激活行展开 `#include`。 */
    readonly allowIncludes: boolean;
    /** 是否允许在激活行替换 `#{key}` 占位符。 */
    readonly allowPlaceholders: boolean;
}

/**
 * 着色器预处理器：轻量文本预处理并生成最终 WGSL 源码（不是完整 WGSL 宏系统）。
 *
 * @remarks
 * 仅支持以下指令与替换（内置材质、`MaterialExtension` 与 `ShaderMaterial` 共用同一子集）：
 * - `#include "path"`：从 {@link ShaderLibrary} 获取源文并内联。仅在当前条件分支激活时展开；
 *   一次 `process()` 内同一路径只包含一次，且只有实际激活的包含路径计入去重——未激活分支中的
 *   include 不得抢占后续激活分支的包含机会；
 * - `#ifdef NAME` / `#ifndef NAME` / `#else` / `#endif`：按 define 集合启用分支，支持嵌套栈；
 *   `#ifndef` 在名称未定义时激活分支；不支持 `#elif`、`#define`、表达式与函数宏；
 * - `#{key}`：通过 {@link ShaderPublic} 替换为绑定 / 常量 / location 等数值。仅在当前条件分支
 *   激活时替换；激活分支的缺失键按 0 替换并告警，未激活分支不替换也不告警。
 *
 * 条件处理按激活分支进行：占位符展开出的多行源码（如 `MaterialExtension` 的前置 WGSL）
 * 仍需继续参与条件指令处理；注入内容不会再展开 `#include` 或递归替换占位符，保持既有注入语义。
 *
 * 自定义 / 扩展材质不得依赖未列出的预处理语法；需要常量表达式时在 TS 侧拼接或使用占位符。
 * @group 着色器
 */
export class ShaderPreprocessor {
    /** 独占一行的 `#include "path"` 指令（允许尾随空白与 `//` 注释） */
    private static readonly includeReg = /^#include\s+"([^"]+)"[^\S]*(?:\/\/.*)?$/;

    /** 独占一行的 `#ifdef NAME` 指令（允许尾随空白与 `//` 注释） */
    private static readonly ifdefReg = /^[^\S\r\n]*#ifdef\s+(\w+)[^\S]*(?:\/\/.*)?$/m;
    /** 独占一行的 `#ifndef NAME` 指令（允许尾随空白与 `//` 注释） */
    private static readonly ifndefReg = /^[^\S\r\n]*#ifndef\s+(\w+)[^\S]*(?:\/\/.*)?$/m;
    /** 独占一行的 `#else` 指令（允许尾随空白与 `//` 注释） */
    private static readonly elseReg = /^[^\S\r\n]*#else[^\S]*(?:\/\/.*)?$/m;
    /** 独占一行的 `#endif` 指令（允许尾随空白与 `//` 注释） */
    private static readonly endifReg = /^[^\S\r\n]*#endif[^\S]*(?:\/\/.*)?$/m;

    /** 匹配 WGSL 源码行中的 `#{key}` 占位符 */
    private static readonly publicReg = /#\{\s*([\w]*?)\s*\}/g;

    /** include 嵌套异常（超过 `SAFE_LOOP`）时返回的兜底着色器，保证仍可编译 */
    private static readonly DEFAULT_SHADER = `
        @vertex fn vertexMain() -> @builtin(position) vec4f { return vec4f(0); }
        @fragment fn fragmentMain() -> @location(0) vec4f { return vec4f(1,0,1,1); }
    `;

    /**
     * 执行着色器预处理并返回最终 WGSL 源码。
     *
     * @remarks
     * 预处理规则：
     * - 支持 `#include "path"`、`#ifdef NAME` / `#ifndef NAME` / `#else` / `#endif` 与 `#{key}` 占位符；
     * - 条件指令在所有分支上解析；`#include` 与占位符仅在激活行生效，未激活分支不展开 include、
     *   不替换占位符也不产生缺失告警；
     * - 激活分支的缺失占位符按 `0` 替换并输出 `console.warn`；
     * - 占位符展开出的多行源码（如 `MaterialExtension` 前置 WGSL）仍参与条件指令处理，
     *   但不会二次展开 include 或递归替换占位符；
     * - 未闭合的 `#ifdef` 在输出前告警；include 递归超过 `SAFE_LOOP` 时记录错误并返回
     *   兜底着色器 `DEFAULT_SHADER`。
     *
     * @param source 待预处理的 WGSL 源码
     * @param defines define 名称集合（默认空集合）
     * @param shaderPublic 占位符映射；省略时缺失占位符按 0 替换并告警
     * @returns 预处理后的 WGSL 源码
     *
     * @example
     * ```ts
     * const wgsl = ShaderPreprocessor.process(
     *     '#include "common/binding/camera"\n#ifdef USE_FOG\n// ...\n#endif',
     *     new Set(['USE_FOG']),
     *     shaderPublic,
     * );
     * ```
     */
    public static process(source: string, defines: ShaderDefineSet = new Set(), shaderPublic: Nullable<ShaderPublic> = null): string {
        const state: PreprocessState = {
            defines,
            shaderPublic,
            includedFiles: new Set<string>(),
            stack: [],
            output: [],
            includeDepth: 0,
            failed: false,
        };

        this.scanText(source, state, { allowIncludes: true, allowPlaceholders: true });

        if (state.failed) return this.DEFAULT_SHADER;

        if (state.stack.length > 0) {
            console.warn(`ShaderPreprocessor: 还有 ${state.stack.length} 个 #ifdef 没有匹配#endif,条件没有闭合!`);
        }

        return state.output.join('\n').trim();
    }

    /**
     * 按激活分支扫描源码：条件指令始终处理，include 与占位符只在激活行生效。
     *
     * @remarks
     * 条件栈与 include 去重由 `state` 在整次 `process()` 调用内共享，因此嵌套 include
     * 与顶点 / 片元拼接的共享 chunk 只处理一次。占位符展开出的多行内容会重新进入本方法处理
     * 条件指令，但通过 `options` 禁用 include / 占位符二次展开，避免违反既有注入语义。
     *
     * @param text 待扫描源码（主源码、包含文件或占位符展开结果）
     * @param state 单次处理共享的状态（条件栈与 include 去重跨 include 共享）
     * @param options 是否允许展开 include / 替换占位符；占位符展开结果不再递归展开两者
     */
    private static scanText(text: string, state: PreprocessState, options: ScanOptions): void {
        const lines = text.split('\n');

        for (const line of lines) {
            if (state.failed) return;

            const trimmed = line.trim();

            const ifdefMatch = trimmed.match(this.ifdefReg);
            if (ifdefMatch) {
                const macro = ifdefMatch[1];
                const parentActive = state.stack.length === 0 ? true : state.stack[state.stack.length - 1].active;
                const currentActive = parentActive && state.defines.has(macro);
                state.stack.push({ parentActive, active: currentActive, hasElse: false });
                continue;
            }

            const ifndefMatch = trimmed.match(this.ifndefReg);
            if (ifndefMatch) {
                const macro = ifndefMatch[1];
                const parentActive = state.stack.length === 0 ? true : state.stack[state.stack.length - 1].active;
                const currentActive = parentActive && !state.defines.has(macro);
                state.stack.push({ parentActive, active: currentActive, hasElse: false });
                continue;
            }

            if (this.elseReg.test(trimmed)) {
                const top = state.stack[state.stack.length - 1];
                if (!top) {
                    console.warn("ShaderPreprocessor: 出现多余 #else，无匹配#ifdef");
                } else if (top.hasElse) {
                    console.warn("ShaderPreprocessor: 出现重复 #else");
                } else {
                    top.hasElse = true;
                    top.active = top.parentActive && !top.active;
                }
                continue;
            }

            if (this.endifReg.test(trimmed)) {
                if (state.stack.length > 0) {
                    state.stack.pop();
                } else {
                    console.warn("ShaderPreprocessor: 出现多余 #endif，无匹配#ifdef");
                }
                continue;
            }

            const isActive = state.stack.length === 0 || state.stack[state.stack.length - 1].active;
            if (!isActive) continue;

            if (options.allowIncludes) {
                const includeMatch = trimmed.match(this.includeReg);
                if (includeMatch) {
                    // 旧实现按行替换 include 时保留了原行的 \r；展开成功时追加到被包含源码末尾，
                    // 被去重 / 缺失时作为空行保留，保持与旧实现一致的逐字节输出。
                    const trailingCR = line.endsWith('\r') ? '\r' : '';
                    const expanded = this.expandInclude(includeMatch[1], state, options, trailingCR);
                    if (!expanded && !state.failed) state.output.push(trailingCR);
                    continue;
                }
            }

            if (options.allowPlaceholders) {
                const expanded = this.replacePlaceholders(line, state);
                if (expanded !== line) {
                    if (this.needsRescanExpanded(expanded)) {
                        // 占位符注入的多行源码（如 MaterialExtension prelude）仍需参与条件指令处理；
                        // 但不再递归展开 include / 占位符，保持既有注入语义。
                        this.scanText(expanded, state, { allowIncludes: false, allowPlaceholders: false });
                    } else {
                        state.output.push(expanded);
                    }
                    continue;
                }
            }

            state.output.push(line);
        }
    }

    /**
     * 展开一个激活分支中的 include，并递归扫描其源码。
     *
     * @remarks
     * 路径在递归前登记，用于去重与循环保护；未激活分支不会调用本方法。
     * `trailingCR` 用于保留旧实现按行替换 include 时原行尾随 `\r` 的输出细节。
     *
     * @param path include 路径（传给 {@link ShaderLibrary.getShaderSource}）
     * @param state 单次处理共享状态
     * @param options 扫描开关
     * @param trailingCR 原 include 行的尾随 `\r`（无 CRLF 时为空字符串）
     * @returns 实际扫描了非空源码时返回 `true`；重复路径 / 缺失 / 空源码 / 深度超限时返回 `false`
     */
    private static expandInclude(
        path: string,
        state: PreprocessState,
        options: ScanOptions,
        trailingCR: string
    ): boolean {
        if (state.includedFiles.has(path)) return false;

        state.includedFiles.add(path);

        if (state.includeDepth >= SAFE_LOOP) {
            console.error('Shader include 死循环！');
            state.failed = true;
            return false;
        }

        const source = ShaderLibrary.getShaderSource(path) || '';
        if (source.length === 0) return false;

        state.includeDepth++;
        try {
            this.scanText(source + trailingCR, state, options);
        } finally {
            state.includeDepth--;
        }
        return true;
    }

    /**
     * 替换单行激活源码中的 `#{key}` 占位符。
     *
     * @param line 待替换的源码行
     * @param state 单次处理共享状态（读取 `shaderPublic`）
     * @returns 替换后的行；缺失键按 `0` 替换并输出 `console.warn`
     */
    private static replacePlaceholders(line: string, state: PreprocessState): string {
        return line.replace(this.publicReg, (match, key: string) => {
            const val = state.shaderPublic?.get(key);
            if (val === undefined) {
                console.warn(`ShaderPreprocessor: 未找到占位符映射 ${match},默认替换为0`);
                return "0";
            }
            return String(val);
        });
    }

    /**
     * 占位符替换结果包含多行或变成条件指令行时，需要重新走条件扫描。
     *
     * @param expanded 已替换占位符的行文本
     * @returns 需要重新扫描时返回 `true`
     */
    private static needsRescanExpanded(expanded: string): boolean {
        if (expanded.indexOf('\n') !== -1 || expanded.indexOf('\r') !== -1) return true;
        const trimmed = expanded.trim();
        return this.ifdefReg.test(trimmed) || this.ifndefReg.test(trimmed)
            || this.elseReg.test(trimmed) || this.endifReg.test(trimmed);
    }
}