import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Tree } from 'yp-plus'

import { basicTreeData } from "./options";
</script>

<template>
  <YpTree
    :tree-data="basicTreeData"
    default-expand-all
    style="max-width: 360px"
  />
</template>`,
  vue2: `<script>
import { Tree } from 'yp-ui'
import { basicTreeData } from './options'

;
</script>

<template>
  <yp-tree
    :tree-data="basicTreeData"
    default-expand-all
    style="max-width: 360px"
  />
</template>`,
  react: `import { Tree } from 'yp-react'

export function Demo() {
return (
    <>
      <Tree
          treeData={basicTreeData}
          default-expand-all
          style={{ width: 360 }} />
    </>
  )
}`,
};
export const checkableCodes: DemoCodes = {
  vue3: `<script setup>
import { Tree } from 'yp-plus'

import { basicTreeData } from './options'
const checked = ref<Array<string | number>>(['0-0-0'])
</script>

<template>
  <div>
    <YpTree
      v-model:checked-keys="checked"
      checkable
      default-expand-all
      :tree-data="basicTreeData"
      style="max-width: 360px"
    />
    <p class="hint">已勾选：{{ checked.join(", ") || "无" }}</p>
  </div>
</template>

<style scoped>
.hint {
  margin-top: 8px;
  font-size: 14px;
  color: var(--yp-color-text-secondary);
}
</style>`,
  vue2: `<script>
import { Tree } from 'yp-ui'
import { basicTreeData } from './options'

const checked = ref<Array<string | number>>(['0-0-0'])
</script>

<template>
  <div>
    <yp-tree
      v-model:checked-keys="checked"
      checkable
      default-expand-all
      :tree-data="basicTreeData"
      style="max-width: 360px"
    />
    <p class="hint">已勾选：{{ checked.join(", ") || "无" }}</p>
  </div>
</template>

<style scoped>
.hint {
  margin-top: 8px;
  font-size: 14px;
  color: var(--yp-color-text-secondary);
}
</style>`,
  react: `import { Tree } from 'yp-react'

export function Demo() {
const checked = ref<Array<string | number>>(['0-0-0'])
  return (
    <>
      <div>
          <Tree
            checkedKeys={checked} onCheckedKeysChange={setChecked}
            checkable
            default-expand-all
            treeData={basicTreeData}
            style={{ width: 360 }} />
          <p className="hint">已勾选：{{ checked.join(", ") || "无" }}</p>
        </div>
    </>
  )
}`,
};
export const checkStrictlyCodes: DemoCodes = {
  vue3: `<script setup>
import { Tree } from 'yp-plus'

import { basicTreeData } from './options'
const checked = ref<Array<string | number>>([])
</script>

<template>
  <div>
    <YpTree
      v-model:checked-keys="checked"
      checkable
      check-strictly
      default-expand-all
      :tree-data="basicTreeData"
      style="max-width: 360px"
    />
    <p class="hint">父子不联动：{{ checked.join(", ") || "无" }}</p>
  </div>
</template>

<style scoped>
.hint {
  margin-top: 8px;
  font-size: 14px;
  color: var(--yp-color-text-secondary);
}
</style>`,
  vue2: `<script>
import { Tree } from 'yp-ui'
import { basicTreeData } from './options'

const checked = ref<Array<string | number>>([])
</script>

<template>
  <div>
    <yp-tree
      v-model:checked-keys="checked"
      checkable
      check-strictly
      default-expand-all
      :tree-data="basicTreeData"
      style="max-width: 360px"
    />
    <p class="hint">父子不联动：{{ checked.join(", ") || "无" }}</p>
  </div>
</template>

<style scoped>
.hint {
  margin-top: 8px;
  font-size: 14px;
  color: var(--yp-color-text-secondary);
}
</style>`,
  react: `import { Tree } from 'yp-react'

export function Demo() {
const checked = ref<Array<string | number>>([])
  return (
    <>
      <div>
          <Tree
            checkedKeys={checked} onCheckedKeysChange={setChecked}
            checkable
            check-strictly
            default-expand-all
            treeData={basicTreeData}
            style={{ width: 360 }} />
          <p className="hint">父子不联动：{{ checked.join(", ") || "无" }}</p>
        </div>
    </>
  )
}`,
};
export const showLineCodes: DemoCodes = {
  vue3: `<script setup>
import { Tree } from 'yp-plus'

const treeData = [
  {
    key: "0",
    label: "道生一",
    children: [
      {
        key: "0-0",
        label: "一生二",
        children: [
          {
            key: "0-0-0",
            label: "二生三",
            children: [
              { key: "0-0-0-0", label: "三生万物" },
              { key: "0-0-0-1", label: "三生万物" },
              { key: "0-0-0-2", label: "三生万物" },
              { key: "0-0-0-3", label: "三生万物" },
              { key: "0-0-0-4", label: "三生万物" },
            ],
          },
          {
            key: "0-0-1",
            label: "二生三",
            children: [{ key: "0-0-1-0", label: "三生万物" }],
          },
          {
            key: "0-0-2",
            label: "二生三",
            children: [{ key: "0-0-2-0", label: "三生万物" }],
          },
          {
            key: "0-0-3",
            label: "二生三",
            children: [{ key: "0-0-3-0", label: "三生万物" }],
          },
        ],
      },
      {
        key: "0-1",
        label: "一生二",
        children: [{ key: "0-1-0", label: "二生三" }],
      },
      {
        key: "0-2",
        label: "一生二",
        children: [{ key: "0-2-0", label: "二生三" }],
      },
    ],
  },
  { key: "1", label: "道生一", children: [{ key: "1-0", label: "一生二" }] },
];
</script>

<template>
  <YpTree
    :tree-data="treeData"
    show-line
    checkable
    default-expand-all
    style="max-width: 360px"
  />
</template>`,
  vue2: `<script>
import { Tree } from 'yp-ui'

const treeData = [
  {
    key: "0",
    label: "道生一",
    children: [
      {
        key: "0-0",
        label: "一生二",
        children: [
          {
            key: "0-0-0",
            label: "二生三",
            children: [
              { key: "0-0-0-0", label: "三生万物" },
              { key: "0-0-0-1", label: "三生万物" },
              { key: "0-0-0-2", label: "三生万物" },
              { key: "0-0-0-3", label: "三生万物" },
              { key: "0-0-0-4", label: "三生万物" },
            ],
          },
          {
            key: "0-0-1",
            label: "二生三",
            children: [{ key: "0-0-1-0", label: "三生万物" }],
          },
          {
            key: "0-0-2",
            label: "二生三",
            children: [{ key: "0-0-2-0", label: "三生万物" }],
          },
          {
            key: "0-0-3",
            label: "二生三",
            children: [{ key: "0-0-3-0", label: "三生万物" }],
          },
        ],
      },
      {
        key: "0-1",
        label: "一生二",
        children: [{ key: "0-1-0", label: "二生三" }],
      },
      {
        key: "0-2",
        label: "一生二",
        children: [{ key: "0-2-0", label: "二生三" }],
      },
    ],
  },
  { key: "1", label: "道生一", children: [{ key: "1-0", label: "一生二" }] },
];
</script>

<template>
  <yp-tree
    :tree-data="treeData"
    show-line
    checkable
    default-expand-all
    style="max-width: 360px"
  />
</template>`,
  react: `import { Tree } from 'yp-react'

export function Demo() {
const treeData = [
    {
      key: "0",
      label: "道生一",
      children: [
        {
          key: "0-0",
          label: "一生二",
          children: [
            {
              key: "0-0-0",
              label: "二生三",
              children: [
                { key: "0-0-0-0", label: "三生万物" },
                { key: "0-0-0-1", label: "三生万物" },
                { key: "0-0-0-2", label: "三生万物" },
                { key: "0-0-0-3", label: "三生万物" },
                { key: "0-0-0-4", label: "三生万物" },
              ],
            },
            {
              key: "0-0-1",
              label: "二生三",
              children: [{ key: "0-0-1-0", label: "三生万物" }],
            },
            {
              key: "0-0-2",
              label: "二生三",
              children: [{ key: "0-0-2-0", label: "三生万物" }],
            },
            {
              key: "0-0-3",
              label: "二生三",
              children: [{ key: "0-0-3-0", label: "三生万物" }],
            },
          ],
        },
        {
          key: "0-1",
          label: "一生二",
          children: [{ key: "0-1-0", label: "二生三" }],
        },
        {
          key: "0-2",
          label: "一生二",
          children: [{ key: "0-2-0", label: "二生三" }],
        },
      ],
    },
    { key: "1", label: "道生一", children: [{ key: "1-0", label: "一生二" }] },
  ];
  return (
    <>
      <Tree
          treeData={treeData}
          show-line
          checkable
          default-expand-all
          style={{ width: 360 }} />
    </>
  )
}`,
};
export const filterableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input, Tree } from 'yp-plus'

import { basicTreeData } from './options'
const pattern = ref('')
</script>

<template>
  <div style="max-width: 360px">
    <YpInput
      v-model="pattern"
      placeholder="输入关键字过滤"
      clearable
      style="margin-bottom: 12px"
    />
    <YpTree :tree-data="basicTreeData" default-expand-all :pattern="pattern" />
  </div>
</template>`,
  vue2: `<script>
import { Input, Tree } from 'yp-ui'
import { basicTreeData } from './options'

export default {
  data() {
return {
    pattern: '',
    }
  },
}
</script>

<template>
  <div style="max-width: 360px">
    <yp-input
      v-model="pattern"
      placeholder="输入关键字过滤"
      clearable
      style="margin-bottom: 12px"
    />
    <yp-tree :tree-data="basicTreeData" default-expand-all :pattern="pattern" />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Input, Tree } from 'yp-react'

export function Demo() {
const [pattern, setPattern] = useState('')
  return (
    <>
      <div style="max-width: 360px">
          <Input
            value={pattern} onChange={setpattern}
            placeholder="输入关键字过滤"
            clearable
            style="margin-bottom: 12px" />
          <Tree treeData={basicTreeData} default-expand-all pattern={pattern} />
        </div>
    </>
  )
}`,
};
export const accordionCodes: DemoCodes = {
  vue3: `<script setup>
import { Tree } from 'yp-plus'

import { basicTreeData } from "./options";
</script>

<template>
  <YpTree :tree-data="basicTreeData" accordion style="max-width: 360px" />
</template>`,
  vue2: `<script>
import { Tree } from 'yp-ui'
import { basicTreeData } from './options'

;
</script>

<template>
  <yp-tree :tree-data="basicTreeData" accordion style="max-width: 360px" />
</template>`,
  react: `import { Tree } from 'yp-react'

export function Demo() {
return (
    <>
      <Tree treeData={basicTreeData} accordion style={{ width: 360 }} />
    </>
  )
}`,
};
export const customFieldCodes: DemoCodes = {
  vue3: `<script setup>
import { Tree } from 'yp-plus'

import { fieldTreeData } from './options'
const fieldNames = { key: 'id', label: 'name', children: 'nodes' }
</script>

<template>
  <YpTree
    :data="fieldTreeData"
    :field-names="fieldNames"
    default-expand-all
    style="max-width: 360px"
  />
</template>`,
  vue2: `<script>
import { Tree } from 'yp-ui'
import { fieldTreeData } from './options'

const fieldNames = { key: 'id', label: 'name', children: 'nodes' }
</script>

<template>
  <yp-tree
    :data="fieldTreeData"
    :field-names="fieldNames"
    default-expand-all
    style="max-width: 360px"
  />
</template>`,
  react: `import { Tree } from 'yp-react'

export function Demo() {
const fieldNames = { key: 'id', label: 'name', children: 'nodes' }
return (
    <>
      <Tree
          data={fieldTreeData}
          fieldNames={fieldNames}
          default-expand-all
          style={{ width: 360 }} />
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Tree } from 'yp-plus'

import { basicTreeData } from './options'
const checked = ref<Array<string | number>>([])
</script>

<template>
  <div>
    <YpTree
      v-model:checked-keys="checked"
      checkable
      block-node
      default-expand-all
      :tree-data="basicTreeData"
      style="max-width: 360px"
    />
    <p class="hint">blockNode + 勾选：{{ checked.join(", ") || "无" }}</p>
  </div>
</template>

<style scoped>
.hint {
  margin-top: 8px;
  font-size: 14px;
  color: var(--yp-color-text-secondary);
}
</style>`,
  vue2: `<script>
import { Tree } from 'yp-ui'
import { basicTreeData } from './options'

const checked = ref<Array<string | number>>([])
</script>

<template>
  <div>
    <yp-tree
      v-model:checked-keys="checked"
      checkable
      block-node
      default-expand-all
      :tree-data="basicTreeData"
      style="max-width: 360px"
    />
    <p class="hint">blockNode + 勾选：{{ checked.join(", ") || "无" }}</p>
  </div>
</template>

<style scoped>
.hint {
  margin-top: 8px;
  font-size: 14px;
  color: var(--yp-color-text-secondary);
}
</style>`,
  react: `import { Tree } from 'yp-react'

export function Demo() {
const checked = ref<Array<string | number>>([])
  return (
    <>
      <div>
          <Tree
            checkedKeys={checked} onCheckedKeysChange={setChecked}
            checkable
            block-node
            default-expand-all
            treeData={basicTreeData}
            style={{ width: 360 }} />
          <p className="hint">blockNode + 勾选：{{ checked.join(", ") || "无" }}</p>
        </div>
    </>
  )
}`,
};
export const lazyCodes: DemoCodes = {
  vue3: `<script setup>
import { Tree } from 'yp-plus'

import type { TreeDataNode } from 'yp-shared'
const treeData = [ { key: '1', label: '一级节点 1', children: true }, { key: '2', label: '一级节点 2', isLeaf: false }, { key: '3', label: '叶子节点', isLeaf: true }, ]
async function load(node: TreeDataNode) {
await new Promise((r) => setTimeout(r, 600))
return [ { key: \`\${node.key}-0\`, label: \`\${node.label} - 子节点 A\`, isLeaf: true }, { key: \`\${node.key}-1\`, label: \`\${node.label} - 子节点 B\`, children: true }, ] }
</script>

<template>
  <YpTree lazy :tree-data="treeData" :load="load" style="max-width: 360px" />
</template>`,
  vue2: `<script>
import { Tree } from 'yp-ui'

import type { TreeDataNode } from 'yp-shared'
const treeData = [ { key: '1', label: '一级节点 1', children: true }, { key: '2', label: '一级节点 2', isLeaf: false }, { key: '3', label: '叶子节点', isLeaf: true }, ]
async function load(node: TreeDataNode) {
await new Promise((r) => setTimeout(r, 600))
return [ { key: \`\${node.key}-0\`, label: \`\${node.label} - 子节点 A\`, isLeaf: true }, { key: \`\${node.key}-1\`, label: \`\${node.label} - 子节点 B\`, children: true }, ] }
</script>

<template>
  <yp-tree lazy :tree-data="treeData" :load="load" style="max-width: 360px" />
</template>`,
  react: `import { Tree } from 'yp-react'

export function Demo() {
const treeData = [ { key: '1', label: '一级节点 1', children: true }, { key: '2', label: '一级节点 2', isLeaf: false }, { key: '3', label: '叶子节点', isLeaf: true }, ]
async function load(node: TreeDataNode) {
await new Promise((r) => setTimeout(r, 600))
return [ { key: \`\${node.key}-0\`, label: \`\${node.label} - 子节点 A\`, isLeaf: true }, { key: \`\${node.key}-1\`, label: \`\${node.label} - 子节点 B\`, children: true }, ] }
return (
    <>
      <Tree lazy treeData={treeData} load={load} style={{ width: 360 }} />
    </>
  )
}`,
};
export const draggableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Tree } from 'yp-plus'

import type { TreeDataNode, TreeDragDropContext } from 'yp-shared'
const treeData = ref([ { key: '0', label: '一级 1', children: [ { key: '0-0', label: '二级 1-1' }, { key: '0-1', label: '二级 1-2' }, ], }, { key: '1', label: '一级 2', children: [ { key: '1-0', label: '二级 2-1' }, { key: '1-1', label: '二级 2-2' }, ], }, { key: '2', label: '一级 3' }, ])
function onDrop(ctx: TreeDragDropContext) { treeData.value = ctx.newData }
</script>

<template>
  <YpTree
    draggable
    default-expand-all
    :tree-data="treeData"
    style="max-width: 360px"
    @drop="onDrop"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Tree } from 'yp-ui'

import type { TreeDataNode, TreeDragDropContext } from 'yp-shared'
const treeData = ref([ { key: '0', label: '一级 1', children: [ { key: '0-0', label: '二级 1-1' }, { key: '0-1', label: '二级 1-2' }, ], }, { key: '1', label: '一级 2', children: [ { key: '1-0', label: '二级 2-1' }, { key: '1-1', label: '二级 2-2' }, ], }, { key: '2', label: '一级 3' }, ])
function onDrop(ctx: TreeDragDropContext) { treeData.value = ctx.newData }
</script>

<template>
  <yp-tree
    draggable
    default-expand-all
    :tree-data="treeData"
    style="max-width: 360px"
    @drop="onDrop"
  />
</template>`,
  react: `import { useState } from 'react'
import { Tree } from 'yp-react'

export function Demo() {
const [treeData, setTreeData] = useState([ { key: '0', label: '一级 1', children: [ { key: '0-0', label: '二级 1-1' }, { key: '0-1', label: '二级 1-2' }, ], }, { key: '1', label: '一级 2', children: [ { key: '1-0', label: '二级 2-1' }, { key: '1-1', label: '二级 2-2' }, ], }, { key: '2', label: '一级 3' }, ])
function onDrop(ctx: TreeDragDropContext) { treeData.value = ctx.newData }
return (
    <>
      <Tree
          draggable
          default-expand-all
          treeData={treeData}
          style={{ width: 360 }}
          onDrop={onDrop} />
    </>
  )
}`,
};
export const virtualCodes: DemoCodes = {
  vue3: `<script setup>
import { Tree } from 'yp-plus'

i < count; i++) {
const children = [] for (let j = 0; j < 5; j++) { children.push({ key: \`\${i}-\${j}\`, label: \`节点 \${i}-\${j}\` }) } roots.push({ key: String(i), label: \`分组 \${i}\`, children }) }
return roots }
const treeData = buildNodes(200)
</script>

<template>
  <YpTree
    virtual
    :height="280"
    :row-height="32"
    default-expand-all
    :tree-data="treeData"
    style="max-width: 360px"
  />
</template>`,
  vue2: `<script>
import { Tree } from 'yp-ui'

i < count; i++) {
const children = [] for (let j = 0; j < 5; j++) { children.push({ key: \`\${i}-\${j}\`, label: \`节点 \${i}-\${j}\` }) } roots.push({ key: String(i), label: \`分组 \${i}\`, children }) }
return roots }
const treeData = buildNodes(200)
</script>

<template>
  <yp-tree
    virtual
    :height="280"
    :row-height="32"
    default-expand-all
    :tree-data="treeData"
    style="max-width: 360px"
  />
</template>`,
  react: `import { Tree } from 'yp-react'

export function Demo() {
  i < count; i++) {
const children = [] for (let j = 0; j < 5; j++) { children.push({ key: \`\${i}-\${j}\`, label: \`节点 \${i}-\${j}\` }) } roots.push({ key: String(i), label: \`分组 \${i}\`, children }) }
return roots }
const treeData = buildNodes(200)
  return (
    <>
      <Tree
          virtual
          height={280}
          rowHeight={32}
          default-expand-all
          treeData={treeData}
          style={{ width: 360 }} />
    </>
  )
}`,
};
