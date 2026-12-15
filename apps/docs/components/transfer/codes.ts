import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Transfer } from 'yp-plus'

const targetKeys = ref<Array<string | number>>([2])
const dataSource = [ { key: 1, title: '内容 1' }, { key: 2, title: '内容 2' }, { key: 3, title: '内容 3', disabled: true }, { key: 4, title: '内容 4' }, { key: 5, title: '内容 5' }, ]
</script>

<template>
  <YpTransfer v-model="targetKeys" :data-source="dataSource" />
</template>`,
  vue2: `<script>
import { Transfer } from 'yp-ui'

const targetKeys = ref<Array<string | number>>([2])
const dataSource = [ { key: 1, title: '内容 1' }, { key: 2, title: '内容 2' }, { key: 3, title: '内容 3', disabled: true }, { key: 4, title: '内容 4' }, { key: 5, title: '内容 5' }, ]
</script>

<template>
  <yp-transfer v-model="targetKeys" :data-source="dataSource" />
</template>`,
  react: `import { Transfer } from 'yp-react'

export function Demo() {
  const targetKeys = ref<Array<string | number>>([2])
const dataSource = [ { key: 1, title: '内容 1' }, { key: 2, title: '内容 2' }, { key: 3, title: '内容 3', disabled: true }, { key: 4, title: '内容 4' }, { key: 5, title: '内容 5' }, ]
  return (
    <>
      <Transfer value={targetKeys} onChange={settargetKeys} dataSource={dataSource} />
    </>
  )
}`,
};
export const filterableCodes: DemoCodes = {
  vue3: `<script setup>
import { Transfer } from 'yp-plus'

const targetKeys = ref<Array<string | number>>([1, 4])
const data = Array.from({ length: 12 }).map((_, i) => ({ key: i + 1, label: \`选项 \${i + 1}\`, disabled: i === 2,
}))
</script>

<template>
  <YpTransfer
    v-model="targetKeys"
    :data="data"
    filterable
    filter-placeholder="搜索选项"
    :titles="['待选', '已选']"
  />
</template>`,
  vue2: `<script>
import { Transfer } from 'yp-ui'

const targetKeys = ref<Array<string | number>>([1, 4])
const data = Array.from({ length: 12 }).map((_, i) => ({ key: i + 1, label: \`选项 \${i + 1}\`, disabled: i === 2,
}))
</script>

<template>
  <yp-transfer
    v-model="targetKeys"
    :data="data"
    filterable
    filter-placeholder="搜索选项"
    :titles="['待选', '已选']"
  />
</template>`,
  react: `import { Transfer } from 'yp-react'

export function Demo() {
  const targetKeys = ref<Array<string | number>>([1, 4])
const data = Array.from({ length: 12 }).map((_, i) => ({ key: i + 1, label: \`选项 \${i + 1}\`, disabled: i === 2,
  }))
  return (
    <>
      <Transfer
          value={targetKeys} onChange={settargetKeys}
          data={data}
          filterable
          filterPlaceholder="搜索选项"
          titles={['待选', '已选']} />
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Transfer } from 'yp-plus'

const targetKeys = ref<Array<string | number>>(['b'])
const dataSource = [ { key: 'a', title: 'Item A' }, { key: 'b', title: 'Item B' }, { key: 'c', title: 'Item C' }, { key: 'd', title: 'Item D' }, ]
</script>

<template>
  <YpTransfer
    v-model="targetKeys"
    :data-source="dataSource"
    :titles="['候选', '已选']"
    :button-texts="['到右边', '到左边']"
    target-order="push"
  />
</template>`,
  vue2: `<script>
import { Transfer } from 'yp-ui'

const targetKeys = ref<Array<string | number>>(['b'])
const dataSource = [ { key: 'a', title: 'Item A' }, { key: 'b', title: 'Item B' }, { key: 'c', title: 'Item C' }, { key: 'd', title: 'Item D' }, ]
</script>

<template>
  <yp-transfer
    v-model="targetKeys"
    :data-source="dataSource"
    :titles="['候选', '已选']"
    :button-texts="['到右边', '到左边']"
    target-order="push"
  />
</template>`,
  react: `import { Transfer } from 'yp-react'

export function Demo() {
  const targetKeys = ref<Array<string | number>>(['b'])
const dataSource = [ { key: 'a', title: 'Item A' }, { key: 'b', title: 'Item B' }, { key: 'c', title: 'Item C' }, { key: 'd', title: 'Item D' }, ]
  return (
    <>
      <Transfer
          value={targetKeys} onChange={settargetKeys}
          dataSource={dataSource}
          titles={['候选', '已选']}
          buttonTexts={['到右边', '到左边']}
          targetOrder="push" />
    </>
  )
}`,
};
export const oneWayCodes: DemoCodes = {
  vue3: `<script setup>
import { Transfer } from 'yp-plus'

const targetKeys = ref<Array<string | number>>([])
const dataSource = [ { key: 'a', title: '备选 A' }, { key: 'b', title: '备选 B' }, { key: 'c', title: '备选 C' }, { key: 'd', title: '备选 D' },
]
</script>

<template>
  <YpTransfer
    v-model="targetKeys"
    :data-source="dataSource"
    one-way
    :titles="['候选池', '已分配']"
    :operations="['加入', '']"
  />
</template>`,
  vue2: `<script>
import { Transfer } from 'yp-ui'

const targetKeys = ref<Array<string | number>>([])
const dataSource = [ { key: 'a', title: '备选 A' }, { key: 'b', title: '备选 B' }, { key: 'c', title: '备选 C' }, { key: 'd', title: '备选 D' },
]
</script>

<template>
  <yp-transfer
    v-model="targetKeys"
    :data-source="dataSource"
    one-way
    :titles="['候选池', '已分配']"
    :operations="['加入', '']"
  />
</template>`,
  react: `import { Transfer } from 'yp-react'

export function Demo() {
  const targetKeys = ref<Array<string | number>>([])
const dataSource = [ { key: 'a', title: '备选 A' }, { key: 'b', title: '备选 B' }, { key: 'c', title: '备选 C' }, { key: 'd', title: '备选 D' },
  ]
  return (
    <>
      <Transfer
          value={targetKeys} onChange={settargetKeys}
          dataSource={dataSource}
          one-way
          titles={['候选池', '已分配']}
          operations={['加入', '']} />
    </>
  )
}`,
};
export const multiCodes: DemoCodes = {
  vue3: `<script setup>
import { Transfer } from 'yp-plus'

/** 多级：长度为 N-1 的矩阵；第 0 列候选由 data 自动推导 */
const targetKeys = ref<Array<Array<string | number>>>([["b"], ["e"]]);
const dataSource = [
  { key: "a", title: "Item A" },
  { key: "b", title: "Item B" },
  { key: "c", title: "Item C" },
  { key: "d", title: "Item D" },
  { key: "e", title: "Item E" },
];
</script>

<template>
  <div>
    <YpTransfer
      v-model="targetKeys"
      :data-source="dataSource"
      :titles="['候选', '已选', '已归档']"
      :button-texts="['到右边', '到左边']"
    />
    <pre class="transfer-multi-value">{{ targetKeys }}</pre>
  </div>
</template>

<style scoped>
.transfer-multi-value {
  margin: 12px 0 0;
  padding: 10px 12px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft, #f6f6f7);
  font-size: 12px;
  line-height: 1.5;
  overflow: auto;
}
</style>`,
  vue2: `<script>
import { Transfer } from 'yp-ui'

/** 多级：长度为 N-1 的矩阵；第 0 列候选由 data 自动推导 */
const targetKeys = ref<Array<Array<string | number>>>([["b"], ["e"]]);
const dataSource = [
  { key: "a", title: "Item A" },
  { key: "b", title: "Item B" },
  { key: "c", title: "Item C" },
  { key: "d", title: "Item D" },
  { key: "e", title: "Item E" },
];
</script>

<template>
  <div>
    <yp-transfer
      v-model="targetKeys"
      :data-source="dataSource"
      :titles="['候选', '已选', '已归档']"
      :button-texts="['到右边', '到左边']"
    />
    <pre class="transfer-multi-value">{{ targetKeys }}</pre>
  </div>
</template>

<style scoped>
.transfer-multi-value {
  margin: 12px 0 0;
  padding: 10px 12px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft, #f6f6f7);
  font-size: 12px;
  line-height: 1.5;
  overflow: auto;
}
</style>`,
  react: `import { Transfer } from 'yp-react'

export function Demo() {
  /** 多级：长度为 N-1 的矩阵；第 0 列候选由 data 自动推导 */
  const targetKeys = ref<Array<Array<string | number>>>([["b"], ["e"]]);
  const dataSource = [
    { key: "a", title: "Item A" },
    { key: "b", title: "Item B" },
    { key: "c", title: "Item C" },
    { key: "d", title: "Item D" },
    { key: "e", title: "Item E" },
  ];
  return (
    <>
      <div>
          <Transfer
            value={targetKeys} onChange={settargetKeys}
            dataSource={dataSource}
            titles={['候选', '已选', '已归档']}
            buttonTexts={['到右边', '到左边']} />
          <pre className="transfer-multi-value">{{ targetKeys }}</pre>
        </div>
    </>
  )
}`,
};
