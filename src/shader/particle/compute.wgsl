struct ForceParams {
    params0: vec4f,   // typeCode, strength, frequency, amplitude
    vecA: vec4f,      // acceleration / center / position xyz, seed
    vecB: vec4f,      // axis xyz, unused
};

struct Params {
    gravity: vec4f,        // xyz = gravity, w = drag
    direction: vec4f,      // xyz = normalized direction, w = spread
    startColor: vec4f,
    endColor: vec4f,
    shapeSize: vec4f,      // xyz = box size, w = sphere radius
    misc0: vec4f,          // dt, time, activeCount, capacity
    misc1: vec4f,          // speedMin, speedMax, lifetimeMin, lifetimeMax
    misc2: vec4f,          // startSize, endSize, sizeVariance, rotationMin
    misc3: vec4f,          // rotationMax, angularSpeedMin, angularSpeedMax, sizeCurve
    misc4: vec4f,          // colorCurve, seed, shape, atlasColumns
    misc5: vec4f,          // atlasRows, atlasFps, randomStartFrame, unused
    misc6: vec4f,          // atlasFrameStart, atlasFrameEnd, atlasFrameCount, unused
    misc7: vec4f,          // shapeInnerRadius, shapeHeight, colorStopCount, forceCount
    stopTimes: vec4f,      // colorStopTimes[0..3]
    stopColor0: vec4f,
    stopColor1: vec4f,
    stopColor2: vec4f,
    stopColor3: vec4f,
    forces: array<ForceParams, 4>,
    collision0: vec4f,     // floorEnabled, floorHeight, floorBounce, floorFriction
    collision1: vec4f,     // floorKill, killBoundsEnabled, unused, unused
    killMin: vec4f,        // killBounds min xyz, unused
    killMax: vec4f,        // killBounds max xyz, unused
};

// 每粒子物理状态（48 B）
struct ParticleState {
    posVel: vec4f,   // xyz = position
    velAge: vec4f,   // xyz = velocity, w = age
    lifeRot: vec4f,  // x = life, y = rotation, z = angularSpeed, w = random01
};

// 与渲染顶点布局严格对应（80 B / 20 floats）
struct InstanceData {
    posColorR: vec4f,    // position.xyz, color.r
    colorGaSize: vec4f,  // color.gba, size
    uvRect: vec4f,       // scale.xy, offset.xy
    misc: vec4f,         // rotation, life01, 0, 0
    velocity: vec4f,     // velocity.xyz（模拟空间）, 0
};

@group(0) @binding(0) var<storage, read_write> states: array<ParticleState>;
@group(0) @binding(1) var<storage, read_write> instances: array<InstanceData>;
@group(0) @binding(2) var<uniform> params: Params;

const PI: f32 = 3.14159265359;

fn rand01(seed: u32, k: u32) -> f32 {
    var x = seed ^ (k * 747796405u);
    x ^= x >> 16u;
    x *= 2246822519u;
    x ^= x >> 13u;
    x *= 3266489917u;
    x ^= x >> 16u;
    return f32(x & 0x00FFFFFFu) / 16777215.0;
}

fn curveValue(mode: f32, t: f32) -> f32 {
    let x = clamp(t, 0.0, 1.0);
    if (mode > 1.5) {
        let inv = 1.0 - x;
        return 1.0 - inv * inv;
    }
    if (mode > 0.5) {
        return x * x;
    }
    return x;
}

// 与 particle-math.ts 的 hashParticleLattice / valueNoise3 保持一致的整数哈希与三线性值噪声
fn hashLattice(ix: i32, iy: i32, iz: i32, seed: u32) -> f32 {
    var h = bitcast<u32>(ix) * 374761393u
        + bitcast<u32>(iy) * 668265263u
        + bitcast<u32>(iz) * 2147483647u
        + seed * 747796405u;
    h = h ^ (h >> 13u);
    h = h * 1274126177u;
    h = h ^ (h >> 16u);
    return f32(h & 0x00FFFFFFu) / 16777215.0;
}

fn valueNoise3(p: vec3f, seed: u32) -> f32 {
    let ix = i32(floor(p.x));
    let iy = i32(floor(p.y));
    let iz = i32(floor(p.z));
    let f = p - vec3f(f32(ix), f32(iy), f32(iz));
    let u = f * f * (vec3f(3.0) - 2.0 * f);
    let c000 = hashLattice(ix, iy, iz, seed);
    let c100 = hashLattice(ix + 1, iy, iz, seed);
    let c010 = hashLattice(ix, iy + 1, iz, seed);
    let c110 = hashLattice(ix + 1, iy + 1, iz, seed);
    let c001 = hashLattice(ix, iy, iz + 1, seed);
    let c101 = hashLattice(ix + 1, iy, iz + 1, seed);
    let c011 = hashLattice(ix, iy + 1, iz + 1, seed);
    let c111 = hashLattice(ix + 1, iy + 1, iz + 1, seed);
    let x00 = c000 + (c100 - c000) * u.x;
    let x10 = c010 + (c110 - c010) * u.x;
    let x01 = c001 + (c101 - c001) * u.x;
    let x11 = c011 + (c111 - c011) * u.x;
    let y0 = x00 + (x10 - x00) * u.y;
    let y1 = x01 + (x11 - x01) * u.y;
    return (y0 + (y1 - y0) * u.z) * 2.0 - 1.0;
}

fn forceAcceleration(pos: vec3f) -> vec3f {
    var acc = vec3f(0.0);
    let count = min(u32(max(params.misc7.w, 0.0)), 4u);
    for (var i = 0u; i < count; i++) {
        let f = params.forces[i];
        let kind = u32(max(f.params0.x, 0.0));
        if (kind == 1u) {
            acc += f.vecA.xyz;
        } else if (kind == 2u) {
            let axis = f.vecB.xyz;
            let radial = pos - f.vecA.xyz;
            let axial = dot(radial, axis);
            let tangential = radial - axis * axial;
            acc += cross(axis, tangential) * f.params0.y;
        } else if (kind == 3u || kind == 4u) {
            let delta = f.vecA.xyz - pos;
            let distSq = dot(delta, delta);
            if (distSq > 0.00000001) {
                let dist = sqrt(distSq);
                let denom = max(distSq * dist, 0.0001);
                let sign = select(-1.0, 1.0, kind == 3u);
                acc += delta * (sign * f.params0.y / denom);
            }
        } else if (kind == 5u) {
            let q = pos * f.params0.z;
            let seed = u32(max(f.vecA.w, 0.0));
            let noise = vec3f(
                valueNoise3(q, seed),
                valueNoise3(q, seed + 1u),
                valueNoise3(q, seed + 2u)
            );
            acc += noise * f.params0.w;
        }
    }
    return acc;
}

fn respawn(seed: u32) -> ParticleState {
    let shape = u32(params.misc4.z);

    var pos = vec3f(0.0);
    if (shape == 1u) {
        let u = rand01(seed, 1u) * 2.0 - 1.0;
        let phi = rand01(seed, 2u) * 2.0 * PI;
        let r = params.shapeSize.w * pow(rand01(seed, 3u), 0.3333333);
        let s = sqrt(max(0.0, 1.0 - u * u));
        pos = vec3f(r * s * cos(phi), r * u, r * s * sin(phi));
    } else if (shape == 2u) {
        let boxRand = vec3f(rand01(seed, 4u), rand01(seed, 5u), rand01(seed, 6u)) - vec3f(0.5);
        pos = boxRand * params.shapeSize.xyz;
    } else if (shape == 3u) {
        // 圆锥：顶点在原点、沿 +Y；y = h * cbrt(u) 保证体积均匀
        let height = max(params.misc7.y, 0.0);
        let baseRadius = params.shapeSize.w;
        let u = rand01(seed, 20u);
        let v = rand01(seed, 21u);
        let phi = rand01(seed, 22u) * 2.0 * PI;
        let y = height * pow(u, 0.3333333);
        let radiusRatio = select(0.0, y / height, height > 0.0001);
        let rho = baseRadius * radiusRatio * sqrt(v);
        pos = vec3f(rho * cos(phi), y, rho * sin(phi));
    } else if (shape == 4u) {
        // 圆环：XZ 平面内圆环面积均匀采样
        let outer = max(params.shapeSize.w, 0.0);
        let inner = clamp(params.misc7.x, 0.0, outer);
        let r = sqrt(inner * inner + rand01(seed, 23u) * (outer * outer - inner * inner));
        let phi = rand01(seed, 24u) * 2.0 * PI;
        pos = vec3f(r * cos(phi), 0.0, r * sin(phi));
    } else if (shape == 5u) {
        // 半球：+Y 上半球体积均匀采样
        let u = rand01(seed, 25u) * 2.0 - 1.0;
        let phi = rand01(seed, 26u) * 2.0 * PI;
        let r = params.shapeSize.w * pow(rand01(seed, 27u), 0.3333333);
        let s = sqrt(max(0.0, 1.0 - u * u));
        pos = vec3f(r * s * cos(phi), abs(r * u), r * s * sin(phi));
    } else if (shape == 6u) {
        // 线段：沿本地 X 轴，长度 shapeSize.x
        pos = vec3f((rand01(seed, 28u) - 0.5) * params.shapeSize.x, 0.0, 0.0);
    }

    let dir = normalize(params.direction.xyz);
    let fallback = select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(dir.y) > 0.99);
    let right = normalize(cross(dir, fallback));
    let up = normalize(cross(right, dir));

    var speedDir = dir;
    let spread = params.direction.w;
    if (spread > 0.0) {
        let cosMax = cos(min(spread, PI));
        let cosTheta = 1.0 - rand01(seed, 7u) * (1.0 - cosMax);
        let sinTheta = sqrt(max(0.0, 1.0 - cosTheta * cosTheta));
        let phi = rand01(seed, 8u) * 2.0 * PI;
        speedDir = normalize(dir * cosTheta + right * (cos(phi) * sinTheta) + up * (sin(phi) * sinTheta));
    }

    let speed = mix(params.misc1.x, params.misc1.y, rand01(seed, 9u));
    let life = mix(params.misc1.z, params.misc1.w, rand01(seed, 10u));

    var st: ParticleState;
    st.posVel = vec4f(pos, 0.0);
    st.velAge = vec4f(speedDir * speed, 0.0);
    st.lifeRot = vec4f(
        life,
        mix(params.misc2.w, params.misc3.x, rand01(seed, 11u)),
        mix(params.misc3.y, params.misc3.z, rand01(seed, 12u)),
        rand01(seed, 13u)
    );
    return st;
}

@compute @workgroup_size(64)
fn computeMain(@builtin(global_invocation_id) gid: vec3u) {
    let index = gid.x;
    let activeSlots = u32(params.misc0.z);
    let capacity = u32(params.misc0.w);
    if (index >= activeSlots || index >= capacity) {
        return;
    }

    var st = states[index];
    var age = st.velAge.w;

    if (st.lifeRot.x <= 0.0 || age >= st.lifeRot.x) {
        let timeSeed = u32(params.misc0.y * 1000.0);
        let seed = u32(params.misc4.y) ^ (index * 747796405u) ^ timeSeed;
        st = respawn(seed);
        age = 0.0;
    }

    let dt = params.misc0.x;
    let acc = params.gravity.xyz + forceAcceleration(st.posVel.xyz);
    var vel = st.velAge.xyz + acc * dt;
    vel *= 1.0 / (1.0 + params.gravity.w * dt);
    var pos = st.posVel.xyz + vel * dt;
    age += dt;

    var killed = false;
    if (params.collision1.y > 0.5) {
        if (any(pos < params.killMin.xyz) || any(pos > params.killMax.xyz)) {
            killed = true;
        }
    }
    if (!killed && params.collision0.x > 0.5 && pos.y < params.collision0.y) {
        if (params.collision1.x > 0.5) {
            killed = true;
        } else {
            pos.y = params.collision0.y;
            if (vel.y < 0.0) {
                vel.y = -vel.y * params.collision0.z;
            }
            let keep = 1.0 - params.collision0.w;
            vel.x *= keep;
            vel.z *= keep;
        }
    }

    st.posVel = vec4f(pos, 0.0);
    st.velAge = vec4f(vel, age);
    if (killed) {
        st.lifeRot.x = 0.0;
        states[index] = st;
        var hidden: InstanceData;
        hidden.posColorR = vec4f(0.0);
        hidden.colorGaSize = vec4f(0.0);
        hidden.uvRect = vec4f(1.0, 1.0, 0.0, 0.0);
        hidden.misc = vec4f(0.0);
        hidden.velocity = vec4f(0.0);
        instances[index] = hidden;
        return;
    }
    states[index] = st;

    let life = max(st.lifeRot.x, 0.0001);
    let t = clamp(age / life, 0.0, 1.0);
    let sizeT = curveValue(params.misc3.w, t);
    let colorT = curveValue(params.misc4.x, t);
    let variance = 1.0 + (st.lifeRot.w * 2.0 - 1.0) * params.misc2.z;
    let size = mix(params.misc2.x, params.misc2.y, sizeT) * variance;
    var color = mix(params.startColor, params.endColor, colorT);
    let stopCount = min(u32(params.misc7.z), 4u);
    if (stopCount > 0u) {
        var stopTimes = array<f32, 4>(params.stopTimes.x, params.stopTimes.y, params.stopTimes.z, params.stopTimes.w);
        var stopColors = array<vec4f, 4>(params.stopColor0, params.stopColor1, params.stopColor2, params.stopColor3);
        let ct = clamp(colorT, 0.0, 1.0);
        let lastIndex = stopCount - 1u;
        if (ct <= stopTimes[0]) {
            color = stopColors[0];
        } else if (ct >= stopTimes[lastIndex]) {
            color = stopColors[lastIndex];
        } else {
            for (var i = 0u; i < lastIndex; i++) {
                let t0 = stopTimes[i];
                let t1 = stopTimes[i + 1u];
                if (ct >= t0 && ct <= t1) {
                    let span = t1 - t0;
                    if (span > 0.00001) {
                        color = mix(stopColors[i], stopColors[i + 1u], (ct - t0) / span);
                    } else {
                        color = stopColors[i + 1u];
                    }
                    break;
                }
            }
        }
    }

    let columns = params.misc4.w;
    let rows = params.misc5.x;
    var uvScale = vec2f(1.0);
    var uvOffset = vec2f(0.0);
    if (columns > 0.0 && rows > 0.0) {
        uvScale = vec2f(1.0 / columns, 1.0 / rows);
        let frameStart = params.misc6.x;
        let frameEnd = params.misc6.y;
        let frameCount = max(1.0, params.misc6.z);
        var frame = frameStart;
        let fps = params.misc5.y;
        if (fps > 0.0) {
            let f = floor(age * fps);
            frame = frameStart + (f - floor(f / frameCount) * frameCount);
        } else if (params.misc5.z > 0.5) {
            frame = frameStart + floor(st.lifeRot.w * frameCount);
        }
        frame = clamp(frame, frameStart, frameEnd);
        let col = frame - floor(frame / columns) * columns;
        let row = floor(frame / columns);
        uvOffset = vec2f(col / columns, row / rows);
    }

    var inst: InstanceData;
    inst.posColorR = vec4f(pos, color.r);
    inst.colorGaSize = vec4f(color.g, color.b, color.a, size);
    inst.uvRect = vec4f(uvScale, uvOffset);
    inst.misc = vec4f(st.lifeRot.y, t, 0.0, 0.0);
    inst.velocity = vec4f(vel, 0.0);
    instances[index] = inst;
}
