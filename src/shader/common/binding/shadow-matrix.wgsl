// 阴影 Pass 的自定义阴影 shader 矩阵绑定（group 0 binding 0，动态偏移 UBO）。
// 每个投射体占用一个 256 字节槽位；字段按列主序 mat4x4f 排列：
//   offset 0   mvp                 = lightViewProjection * entityWorld
//   offset 64  world               = 实体世界矩阵（非实例 / 蒙皮场景乘以它）
//   offset 128 lightViewProjection = 光源视图投影矩阵
// 实例化时需先乘实例矩阵：world = shadowMatrices.world * instanceMat。
struct ShadowMatrices {
    mvp: mat4x4f,
    world: mat4x4f,
    lightViewProjection: mat4x4f,
};

@group(#{bindGroupShadowMatrix}) @binding(#{bindingShadowMatrix}) var<uniform> shadowMatrices: ShadowMatrices;
