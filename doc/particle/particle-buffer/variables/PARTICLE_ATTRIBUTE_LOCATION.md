[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-buffer](../README.md) / PARTICLE\_ATTRIBUTE\_LOCATION

# Variable: PARTICLE\_ATTRIBUTE\_LOCATION

> `const` **PARTICLE\_ATTRIBUTE\_LOCATION**: `object`

Defined in: [src/particle/particle-buffer.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L33)

粒子顶点 location。

0/1 = quad 位置/UV；2-6 = 实例属性。该布局是粒子专用的特化预算，
不与 `VERTEX_ATTRIBUTE_LOCATION` 共享。

## Type Declaration

### INSTANCE\_COLOR

> `readonly` **INSTANCE\_COLOR**: `3` = `3`

### INSTANCE\_MISC

> `readonly` **INSTANCE\_MISC**: `6` = `6`

### INSTANCE\_POSITION

> `readonly` **INSTANCE\_POSITION**: `2` = `2`

### INSTANCE\_SIZE

> `readonly` **INSTANCE\_SIZE**: `4` = `4`

### INSTANCE\_UV

> `readonly` **INSTANCE\_UV**: `5` = `5`

### QUAD\_POSITION

> `readonly` **QUAD\_POSITION**: `0` = `0`

### QUAD\_UV

> `readonly` **QUAD\_UV**: `1` = `1`
