[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/instance-buffer](../README.md) / INSTANCE\_SHADER\_KEYS

# Variable: INSTANCE\_SHADER\_KEYS

> `const` **INSTANCE\_SHADER\_KEYS**: `object`

Defined in: [src/geometry/instance-buffer.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L20)

实例属性在着色器中的占位符键。
布局（InstanceBuffer）与着色器（材质 / 阴影 Pass）共用同一组键，避免字符串漂移。

## Type Declaration

### COLOR

> `readonly` **COLOR**: `"instanceColor"` = `'instanceColor'`

### MATRIX\_0

> `readonly` **MATRIX\_0**: `"instanceMatrix0"` = `'instanceMatrix0'`

### MATRIX\_1

> `readonly` **MATRIX\_1**: `"instanceMatrix1"` = `'instanceMatrix1'`

### MATRIX\_2

> `readonly` **MATRIX\_2**: `"instanceMatrix2"` = `'instanceMatrix2'`

### MATRIX\_3

> `readonly` **MATRIX\_3**: `"instanceMatrix3"` = `'instanceMatrix3'`
