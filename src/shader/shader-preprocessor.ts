import { Nullable } from '../util/nullable';
import { SAFE_LOOP } from '../constant';
import { ShaderLibrary } from './shader-library';
import { ShaderPublic } from './shader-public';

/** 着色器宏定义集合（define 名称）。 */
export type ShaderDefineSet = Set<string>;

/**
 * 着色器预处理器：轻量文本预处理并生成最终 WGSL 源码（不是完整 WGSL 宏系统）。
 *
 * @remarks
 * 仅支持以下指令与替换（内置材质、`MaterialExtension` 与 `ShaderMaterial` 共用同一子集）：
 * - `#include "path"`：从 {@link ShaderLibrary} 获取源文并内联（同一路径在一次处理中只包含一次）；
 * - `#ifdef NAME` / `#else` / `#endif`：按 define 集合启用分支，支持嵌套栈；
 *   不支持 `#ifndef`、`#elif`、`#define`、表达式与函数宏；
 * - `#{key}`：通过 {@link ShaderPublic} 替换为绑定 / 常量 / location 等数值，缺失键按 0 替换并告警。
 *
 * 自定义 / 扩展材质不得依赖未列出的预处理语法；需要常量表达式时在 TS 侧拼接或使用占位符。
 * @group 着色器
 */
export class ShaderPreprocessor {
    private static readonly includeReg = /^[^\S\r\n]*#include\s+"([^"]+)"/gm;

    private static readonly ifdefReg = /^[^\S\r\n]*#ifdef\s+(\w+)[^\S]*(?:\/\/.*)?$/m;
    private static readonly elseReg = /^[^\S\r\n]*#else[^\S]*(?:\/\/.*)?$/m;
    private static readonly endifReg = /^[^\S\r\n]*#endif[^\S]*(?:\/\/.*)?$/m;

    private static readonly publicReg = /#\{\s*([\w]*?)\s*\}/g;

    private static readonly DEFAULT_SHADER = `
        @vertex fn vertexMain() -> @builtin(position) vec4f { return vec4f(0); }
        @fragment fn fragmentMain() -> @location(0) vec4f { return vec4f(1,0,1,1); }
    `;

    public static process(source: string, defines: ShaderDefineSet = new Set(), shaderPublic: Nullable<ShaderPublic> = null): string {
        let code = source;

        const includedFiles = new Set<string>();
        let safe = 0;

        while (this.includeReg.test(code)) {
            if (safe++ > SAFE_LOOP) {
                console.error('Shader include 死循环！');
                return this.DEFAULT_SHADER;
            }
            code = code.replace(this.includeReg, (match, path) => {
                if (includedFiles.has(path)) return '';
                includedFiles.add(path);
                return ShaderLibrary.getShaderSource(path) || '';
            });
        }

        code = code.replace(this.publicReg, (match, key: string) => {
            const val = shaderPublic?.get(key);
            if (val === undefined) {
                console.warn(`ShaderPreprocessor: 未找到占位符映射 ${match},默认替换为0`);
                return "0";
            }
            return String(val);
        });

        const outputLines = ShaderPreprocessor.handleDefines(code, defines);
        return outputLines.join('\n').trim();
    }

    private static handleDefines(code: string, defines: Set<string>): string[] {
        const lines = code.split('\n');
        const output: string[] = [];
        const stack: { parentActive: boolean; active: boolean; hasElse: boolean }[] = [];

        for (const line of lines) {
            const trimmed = line.trim();

            const ifdefMatch = trimmed.match(this.ifdefReg);
            if (ifdefMatch) {
                const macro = ifdefMatch[1];
                const parentActive = stack.length === 0 ? true : stack[stack.length - 1].active;
                const currentActive = parentActive && defines.has(macro);
                stack.push({ parentActive, active: currentActive, hasElse: false });
                continue;
            }

            if (this.elseReg.test(trimmed)) {
                const top = stack[stack.length - 1];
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
                if (stack.length > 0) {
                    stack.pop();
                } else {
                    console.warn("ShaderPreprocessor: 出现多余 #endif，无匹配#ifdef");
                }
                continue;
            }

            const isActive = stack.length === 0 || stack[stack.length - 1].active;
            if (isActive) {
                output.push(line);
            }
        }

        if (stack.length > 0) {
            console.warn(`ShaderPreprocessor: 还有 ${stack.length} 个 #ifdef 没有匹配#endif,条件没有闭合!`);
        }

        return output;
    }
}