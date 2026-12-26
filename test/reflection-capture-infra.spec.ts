/// <reference types="node" />
/**
 * 动态反射 Step 2：离线捕获基础设施测试。
 *
 * 覆盖：CameraSystem 捕获槽位、深度格式参数化的管线状态、
 * 离线 pass 自定义颜色 / 深度附件描述符，以及离线块排序优先级。
 */
import { strict as assert } from 'node:assert';
import type { AbstractMaterial } from '../src/material/abstract-material';
import type { AbstractCameraComponent } from '../src/camera/abstract-camera-component';
import type { RenderPassDesc } from '../src/core/render/render-command';

const g = globalThis as unknown as Record<string, unknown>;
g.GPUShaderStage = { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 };
g.GPUTextureUsage = {
    COPY_SRC: 1,
    COPY_DST: 2,
    TEXTURE_BINDING: 4,
    STORAGE_BINDING: 8,
    RENDER_ATTACHMENT: 16,
};
g.GPUBufferUsage = {
    MAP_READ: 1,
    MAP_WRITE: 2,
    COPY_SRC: 4,
    COPY_DST: 8,
    INDEX: 16,
    VERTEX: 32,
    UNIFORM: 64,
    STORAGE: 128,
    INDIRECT: 256,
    QUERY_RESOLVE: 512,
};

const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { ResourceManager } = require('../src/core/resource/resource-manager') as typeof import('../src/core/resource/resource-manager');
const { CameraSystem } = require('../src/core/system/camera-system') as typeof import('../src/core/system/camera-system');
const { resolveDepthStencilState } = require('../src/core/render/pipeline-manager') as typeof import('../src/core/render/pipeline-manager');
const { RenderCommandQueue } = require('../src/core/render/render-command-queue') as typeof import('../src/core/render/render-command-queue');
const {
    ATTACHMENT_LOAD_OP,
    ATTACHMENT_STORE_OP,
    DEPTH_COMPARE_MODE,
    FORMAT,
    PASS_PRIORITY,
    RENDER_COMMAND_TYPE,
    TEXTURE_FORMAT,
} = require('../src/constant') as typeof import('../src/constant');
const { Matrix44 } = require('../src/math/matrix44') as typeof import('../src/math/matrix44');
const { DEFAULT_COLOR_MANAGEMENT } = require('../src/color') as typeof import('../src/color');

let nextId = 1;
const writeCalls: Array<{ buffer: GPUBuffer; offset: number; values: Float32Array }> = [];
const destroyedBuffers = new Set<GPUBuffer>();
const renderPassDescriptors: GPURenderPassDescriptor[] = [];
const scissorCalls: number[][] = [];

function makeFakeBuffer(desc: GPUBufferDescriptor): GPUBuffer {
    const buffer = {
        size: desc.size,
        label: `buffer-${nextId++}`,
        destroy(): void {
            destroyedBuffers.add(buffer as unknown as GPUBuffer);
        },
    } as unknown as GPUBuffer;
    return buffer;
}

const fakeDevice = {
    queue: {
        writeBuffer(buffer: GPUBuffer, offset: number, data: GPUAllowSharedBufferSource): void {
            if (data instanceof Float32Array) {
                writeCalls.push({ buffer, offset, values: new Float32Array(data) });
            }
        },
        submit(): void { },
    },
    createBuffer(desc: GPUBufferDescriptor): GPUBuffer {
        return makeFakeBuffer(desc);
    },
    createBindGroupLayout(): GPUBindGroupLayout {
        return { id: nextId++ } as unknown as GPUBindGroupLayout;
    },
    createBindGroup(): GPUBindGroup {
        return { id: nextId++ } as unknown as GPUBindGroup;
    },
    createCommandEncoder(): GPUCommandEncoder {
        return {
            beginRenderPass(desc: GPURenderPassDescriptor): GPURenderPassEncoder {
                renderPassDescriptors.push(desc);
                return {
                    setViewport(): void { },
                    setScissorRect(x: number, y: number, w: number, h: number): void {
                        scissorCalls.push([x, y, w, h]);
                    },
                    end(): void { },
                } as unknown as GPURenderPassEncoder;
            },
            finish(): GPUCommandBuffer {
                return { id: nextId++ } as unknown as GPUCommandBuffer;
            },
        } as unknown as GPUCommandEncoder;
    },
} as unknown as GPUDevice;

function setup(): void {
    nextId = 1;
    writeCalls.length = 0;
    destroyedBuffers.clear();
    renderPassDescriptors.length = 0;
    scissorCalls.length = 0;
    setGPUDeviceProvider(() => fakeDevice);
}

function teardown(): void {
    const originalLog = console.log;
    console.log = () => { };
    try {
        ResourceManager.instance.releaseAll();
    } finally {
        console.log = originalLog;
    }
    setGPUDeviceProvider(null);
}

function makeFakeCamera(offset: number): AbstractCameraComponent {
    const makeMatrix = (base: number): InstanceType<typeof Matrix44> => {
        const matrix = new Matrix44();
        for (let i = 0; i < 16; i++) matrix.elements[i] = base + i;
        return matrix;
    };
    return {
        viewMatrix: makeMatrix(offset),
        inverseViewMatrix: makeMatrix(offset + 100),
        projectionMatrix: makeMatrix(offset + 200),
        inverseProjectionMatrix: makeMatrix(offset + 300),
        viewProjectionMatrix: makeMatrix(offset + 400),
    } as unknown as AbstractCameraComponent;
}

function makePassDesc(overrides: Partial<RenderPassDesc>): RenderPassDesc {
    return {
        renderTarget: null,
        colorLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
        colorStoreOp: ATTACHMENT_STORE_OP.STORE,
        depthLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
        depthStoreOp: ATTACHMENT_STORE_OP.STORE,
        stencilLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
        stencilStoreOp: ATTACHMENT_STORE_OP.STORE,
        clearColor: { r: 0, g: 0, b: 0, a: 1 },
        depthClearValue: 1,
        stencilClearValue: 0,
        depthWrite: true,
        depthCompare: DEPTH_COMPARE_MODE.LESS,
        viewportX: 0,
        viewportY: 0,
        viewportW: 16,
        viewportH: 16,
        depthOnly: false,
        depthStencilView: null,
        ...overrides,
    };
}

function testCameraCaptureSlots(): void {
    setup();
    const cameraSystem = new CameraSystem();
    try {
        const slotA = cameraSystem.createCaptureSlot('probe-face-0');
        const slotB = cameraSystem.createCaptureSlot('probe-face-1');
        assert.equal(slotA.name, 'probe-face-0');
        assert.equal(slotA.bindGroupLayout, cameraSystem.bindGroupLayout, '捕获槽位应共享主相机布局');
        assert.equal(slotB.bindGroupLayout, cameraSystem.bindGroupLayout);
        assert.notEqual(slotA.bindGroup, cameraSystem.bindGroup, '捕获槽位应使用独立 bindGroup');
        assert.notEqual(slotA.bindGroup, slotB.bindGroup);

        const camera = makeFakeCamera(1);
        const writesBefore = writeCalls.length;
        slotA.updateData(camera, null, DEFAULT_COLOR_MANAGEMENT);
        const slotWrites = writeCalls.slice(writesBefore);
        assert.equal(slotWrites.length, 3, '应写入矩阵 / 雾 / 输出三个 UBO');

        const internal = slotA as unknown as {
            _bufferResource: { buffer: GPUBuffer };
            _destroyed?: boolean;
        };
        const matrixWrite = slotWrites.find(w => w.buffer === internal._bufferResource.buffer);
        assert.ok(matrixWrite, '应写入槽位矩阵 UBO');
        assert.equal(matrixWrite!.values.length, 16 * 5);
        assert.equal(matrixWrite!.values[0], 1, '矩阵 UBO 首元素应来自槽位相机');
        assert.equal(matrixWrite!.values[16], 101, '逆视图矩阵应紧跟视图矩阵');

        const slotBuffer = internal._bufferResource.buffer;
        slotA.destroy();
        assert.ok(destroyedBuffers.has(slotBuffer), '销毁槽位应释放其 UBO');
        assert.equal((cameraSystem as unknown as { _captureSlots: Set<unknown> })._captureSlots.size, 1);
        slotA.destroy();
        assert.equal((cameraSystem as unknown as { _captureSlots: Set<unknown> })._captureSlots.size, 1);

        slotB.destroy();
        assert.equal((cameraSystem as unknown as { _captureSlots: Set<unknown> })._captureSlots.size, 0);
    } finally {
        cameraSystem.destroy();
        teardown();
    }
}

function testDepthStencilFormatOverride(): void {
    const material = {
        stencilMode: undefined,
        depthWriteEnabled: undefined,
        depthCompare: undefined,
    } as unknown as AbstractMaterial;
    const depthOpts = {
        depthWriteEnabled: true,
        depthCompare: DEPTH_COMPARE_MODE.LESS,
    } as unknown as Parameters<typeof resolveDepthStencilState>[1];

    const defaultState = resolveDepthStencilState(material, depthOpts);
    assert.equal(defaultState.format, TEXTURE_FORMAT.DEPTH_24_PLUS_STENCIL_18);

    const overrideState = resolveDepthStencilState(material, depthOpts, FORMAT.DEPTH_32_FLOAT);
    assert.equal(overrideState.format, FORMAT.DEPTH_32_FLOAT);
    assert.equal(overrideState.depthWriteEnabled, true);
    assert.equal(overrideState.stencilFront, undefined, '无模板格式不应写入模板状态');
}

function testOfflinePassCustomAttachments(): void {
    setup();
    const queue = new RenderCommandQueue({} as never);
    try {
        const colorView = { label: 'probe-face-0' } as unknown as GPUTextureView;
        const depthView = { label: 'probe-depth' } as unknown as GPUTextureView;
        queue.enqueueBeginPass(makePassDesc({
            colorView,
            colorFormat: TEXTURE_FORMAT.RGBA_16_FLOAT,
            sampleCount: 1,
            depthView,
            depthFormat: FORMAT.DEPTH_32_FLOAT,
            attachmentWidth: 16,
            attachmentHeight: 16,
            depthClearValue: 0.5,
        }), { isOfflinePass: true });
        queue.enqueueEndPass();
        queue.sortAndOptimize();
        queue.submit({
            pixelWidth: 128,
            pixelHeight: 128,
            format: TEXTURE_FORMAT.RGBA_8_UNORM,
        } as never);

        assert.equal(renderPassDescriptors.length, 1);
        const desc = renderPassDescriptors[0];
        const colorAttachments = Array.from(desc.colorAttachments);
        assert.equal(colorAttachments.length, 1);
        const colorAtt = colorAttachments[0] as GPURenderPassColorAttachment;
        assert.equal(colorAtt.view, colorView);
        assert.equal(colorAtt.loadOp, 'clear');
        assert.equal(colorAtt.storeOp, 'store');
        assert.ok(desc.depthStencilAttachment, '应包含深度附件');
        const depthAtt = desc.depthStencilAttachment!;
        assert.equal(depthAtt.view, depthView);
        assert.equal(depthAtt.depthClearValue, 0.5);
        assert.equal(depthAtt.depthLoadOp, 'clear');
        assert.equal(depthAtt.depthStoreOp, 'store');
        assert.equal(
            (depthAtt as unknown as Record<string, unknown>).stencilLoadOp,
            undefined,
            'depth32float 不应写入模板操作'
        );
        assert.deepEqual(scissorCalls[0], [0, 0, 16, 16], '裁剪矩形应按捕获附件尺寸限制');
    } finally {
        queue.frameReset();
        teardown();
    }
}

function testOfflineBlockOrdering(): void {
    setup();
    const queue = new RenderCommandQueue({} as never);
    try {
        const marker = (desc: RenderPassDesc): number => desc.viewportX;
        queue.enqueueBeginPass(makePassDesc({
            viewportX: 1,
            depthOnly: true,
            depthStencilView: { label: 'shadow-depth' } as unknown as GPUTextureView,
        }));
        queue.enqueueEndPass();

        queue.enqueueBeginPass(makePassDesc({ viewportX: 3 }));
        queue.enqueueEndPass();

        queue.enqueueBeginPass(makePassDesc({
            viewportX: 2,
            colorView: { label: 'probe-face-0' } as unknown as GPUTextureView,
            colorFormat: TEXTURE_FORMAT.RGBA_16_FLOAT,
        }), { isOfflinePass: true });
        queue.enqueueEndPass();

        queue.sortAndOptimize();
        const beginCommands = (queue as unknown as { _commands: Array<{ type: number; desc?: RenderPassDesc }> })._commands
            .filter(cmd => cmd.type === RENDER_COMMAND_TYPE.BEGIN_RENDER_PASS);
        assert.deepEqual(beginCommands.map(cmd => marker(cmd.desc!)), [1, 2, 3],
            '离线块应优先且保持入队顺序，普通块随后');
    } finally {
        queue.frameReset();
        teardown();
    }
}

function testPassPriorityExports(): void {
    assert.equal(PASS_PRIORITY.REFLECTION < PASS_PRIORITY.GEOMETRY, true);
    assert.equal(PASS_PRIORITY.REFLECTION > PASS_PRIORITY.SKYBOX, true);
}

const tests: Array<[string, () => void]> = [
    ['CameraSystem 捕获槽位共享布局、独立 UBO 与销毁注销', testCameraCaptureSlots],
    ['resolveDepthStencilState 支持深度格式覆盖', testDepthStencilFormatOverride],
    ['离线 pass 支持自定义颜色 / 深度附件与裁剪尺寸', testOfflinePassCustomAttachments],
    ['离线块优先于普通块且保持入队顺序', testOfflineBlockOrdering],
    ['反射 pass 优先级位于阴影 / 天空盒与几何之间', testPassPriorityExports],
];

let failed = 0;
for (const [name, run] of tests) {
    try {
        run();
        console.log(`  ok - ${name}`);
    } catch (error) {
        failed++;
        console.error(`  FAIL - ${name}`);
        console.error(error);
    }
}

if (failed > 0) {
    process.exit(1);
}

console.log(`reflection-capture-infra: ${tests.length} tests passed`);
