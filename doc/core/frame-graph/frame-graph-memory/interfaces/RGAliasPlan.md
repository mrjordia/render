[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-memory](../README.md) / RGAliasPlan

# Interface: RGAliasPlan

Defined in: [src/core/frame-graph/frame-graph-memory.ts:37](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-memory.ts#L37)

别名规划结果。

## Properties

### excluded

> **excluded**: `object`[]

Defined in: [src/core/frame-graph/frame-graph-memory.ts:42](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-memory.ts#L42)

未参与别名的资源及原因。

#### name

> **name**: `string`

#### reason

> **reason**: `"persistent"` \| `"external"` \| `"culled"` \| `"no-interval"`

***

### logicalBytes

> **logicalBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:44](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-memory.ts#L44)

参与别名的逻辑资源总字节。

***

### physicalBytes

> **physicalBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:46](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-memory.ts#L46)

物理纹理总字节。

***

### savedBytes

> **savedBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:48](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-memory.ts#L48)

别名节省的字节。

***

### slotOf

> **slotOf**: `Map`\<`string`, `number`\>

Defined in: [src/core/frame-graph/frame-graph-memory.ts:39](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-memory.ts#L39)

逻辑资源 → 槽位 id（仅参与别名的 transient 资源）。

***

### slots

> **slots**: [`RGAliasSlot`](RGAliasSlot.md)[]

Defined in: [src/core/frame-graph/frame-graph-memory.ts:40](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-memory.ts#L40)
