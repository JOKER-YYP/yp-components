import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { List } from 'yp-plus'

const items = [
  {
    key: 1,
    title: "列表内容一",
    description: "列表内容描述列表内容描述",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
  {
    key: 2,
    title: "列表内容二",
    description: "列表内容描述列表内容描述",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
  {
    key: 3,
    title: "列表内容三",
    description: "列表内容描述列表内容描述",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
];
</script>

<template><YpList header="列表标题" :data-source="items" /></template>`,
  vue2: `<script>
import { List } from 'yp-ui'

const items = [
  {
    key: 1,
    title: "列表内容一",
    description: "列表内容描述列表内容描述",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
  {
    key: 2,
    title: "列表内容二",
    description: "列表内容描述列表内容描述",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
  {
    key: 3,
    title: "列表内容三",
    description: "列表内容描述列表内容描述",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
];
</script>

<template><yp-list header="列表标题" :data-source="items" /></template>`,
  react: `import { List } from 'yp-react'

export function Demo() {
  const items = [
    {
      key: 1,
      title: "列表内容一",
      description: "列表内容描述列表内容描述",
      image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
    },
    {
      key: 2,
      title: "列表内容二",
      description: "列表内容描述列表内容描述",
      image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
    },
    {
      key: 3,
      title: "列表内容三",
      description: "列表内容描述列表内容描述",
      image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
    },
  ];
  return (
    <>
      <List header="列表标题" dataSource={items} />
    </>
  )
}`,
};
export const borderedCodes: DemoCodes = {
  vue3: `<script setup>
import { List } from 'yp-plus'

const items = [
  { key: 1, title: "列表内容一", description: "列表内容描述" },
  { key: 2, title: "列表内容二", description: "列表内容描述" },
  { key: 3, title: "列表内容三", description: "列表内容描述" },
];
</script>

<template>
  <YpList header="带边框列表" bordered footer="共 3 条" :data-source="items" />
</template>`,
  vue2: `<script>
import { List } from 'yp-ui'

const items = [
  { key: 1, title: "列表内容一", description: "列表内容描述" },
  { key: 2, title: "列表内容二", description: "列表内容描述" },
  { key: 3, title: "列表内容三", description: "列表内容描述" },
];
</script>

<template>
  <yp-list header="带边框列表" bordered footer="共 3 条" :data-source="items" />
</template>`,
  react: `import { List } from 'yp-react'

export function Demo() {
  const items = [
    { key: 1, title: "列表内容一", description: "列表内容描述" },
    { key: 2, title: "列表内容二", description: "列表内容描述" },
    { key: 3, title: "列表内容三", description: "列表内容描述" },
  ];
  return (
    <>
      <List header="带边框列表" bordered footer="共 3 条" dataSource={items} />
    </>
  )
}`,
};
export const stripeCodes: DemoCodes = {
  vue3: `<script setup>
import { List } from 'yp-plus'

const items = [
  { key: 1, title: "列表内容一", description: "斑马纹列表" },
  { key: 2, title: "列表内容二", description: "斑马纹列表" },
  { key: 3, title: "列表内容三", description: "斑马纹列表" },
  { key: 4, title: "列表内容四", description: "斑马纹列表" },
];
</script>

<template>
  <YpList header="斑马纹" bordered stripe :data-source="items" />
</template>`,
  vue2: `<script>
import { List } from 'yp-ui'

const items = [
  { key: 1, title: "列表内容一", description: "斑马纹列表" },
  { key: 2, title: "列表内容二", description: "斑马纹列表" },
  { key: 3, title: "列表内容三", description: "斑马纹列表" },
  { key: 4, title: "列表内容四", description: "斑马纹列表" },
];
</script>

<template>
  <yp-list header="斑马纹" bordered stripe :data-source="items" />
</template>`,
  react: `import { List } from 'yp-react'

export function Demo() {
  const items = [
    { key: 1, title: "列表内容一", description: "斑马纹列表" },
    { key: 2, title: "列表内容二", description: "斑马纹列表" },
    { key: 3, title: "列表内容三", description: "斑马纹列表" },
    { key: 4, title: "列表内容四", description: "斑马纹列表" },
  ];
  return (
    <>
      <List header="斑马纹" bordered stripe dataSource={items} />
    </>
  )
}`,
};
export const layoutCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { List, RadioButton, RadioGroup } from 'yp-plus'

const layout = ref('vertical')
const items = [ { key: 1, title: '列表主要内容', description: '列表内容内容内容内容内容内容内容内容内容内容内容', image: 'https://tdesign.gtimg.com/demo/demo-image-1.png', }, { key: 2, title: '列表主要内容', description: '列表内容内容内容内容内容内容内容内容内容内容内容', image: 'https://tdesign.gtimg.com/demo/demo-image-1.png', },
]
</script>

<template>
  <div class="list-demo">
    <YpRadioGroup v-model="layout" option-type="button" size="sm">
      <YpRadioButton value="horizontal">horizontal</YpRadioButton>
      <YpRadioButton value="vertical">vertical</YpRadioButton>
    </YpRadioGroup>
    <YpList header="布局" bordered :layout="layout" :data-source="items" />
  </div>
</template>

<style scoped>
.list-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { List, RadioButton, RadioGroup } from 'yp-ui'

const layout = ref('vertical')
const items = [ { key: 1, title: '列表主要内容', description: '列表内容内容内容内容内容内容内容内容内容内容内容', image: 'https://tdesign.gtimg.com/demo/demo-image-1.png', }, { key: 2, title: '列表主要内容', description: '列表内容内容内容内容内容内容内容内容内容内容内容', image: 'https://tdesign.gtimg.com/demo/demo-image-1.png', },
]
</script>

<template>
  <div class="list-demo">
    <yp-radio-group v-model="layout" option-type="button" size="sm">
      <yp-radio-button value="horizontal">horizontal</yp-radio-button>
      <yp-radio-button value="vertical">vertical</yp-radio-button>
    </yp-radio-group>
    <yp-list header="布局" bordered :layout="layout" :data-source="items" />
  </div>
</template>

<style scoped>
.list-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { List, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [layout, setLayout] = useState('vertical')
const items = [ { key: 1, title: '列表主要内容', description: '列表内容内容内容内容内容内容内容内容内容内容内容', image: 'https://tdesign.gtimg.com/demo/demo-image-1.png', }, { key: 2, title: '列表主要内容', description: '列表内容内容内容内容内容内容内容内容内容内容内容', image: 'https://tdesign.gtimg.com/demo/demo-image-1.png', },
  ]
  return (
    <>
      <div className="list-demo">
          <RadioGroup value={layout} onChange={setlayout} optionType="button" size="sm">
            <RadioButton value="horizontal">horizontal</RadioButton>
            <RadioButton value="vertical">vertical</RadioButton>
          </RadioGroup>
          <List header="布局" bordered layout={layout} dataSource={items} />
        </div>
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { List, RadioButton, RadioGroup } from 'yp-plus'

const size = ref('medium')
const items = [ { key: 1, title: '列表内容一', description: '尺寸演示' }, { key: 2, title: '列表内容二', description: '尺寸演示' },
]
</script>

<template>
  <div class="list-demo">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <YpList header="尺寸" bordered :size="size" :data-source="items" />
  </div>
</template>

<style scoped>
.list-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { List, RadioButton, RadioGroup } from 'yp-ui'

const size = ref('medium')
const items = [ { key: 1, title: '列表内容一', description: '尺寸演示' }, { key: 2, title: '列表内容二', description: '尺寸演示' },
]
</script>

<template>
  <div class="list-demo">
    <yp-radio-group v-model="size" option-type="button" size="sm">
      <yp-radio-button value="small">small</yp-radio-button>
      <yp-radio-button value="medium">medium</yp-radio-button>
      <yp-radio-button value="large">large</yp-radio-button>
    </yp-radio-group>
    <yp-list header="尺寸" bordered :size="size" :data-source="items" />
  </div>
</template>

<style scoped>
.list-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { List, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [size, setSize] = useState('medium')
const items = [ { key: 1, title: '列表内容一', description: '尺寸演示' }, { key: 2, title: '列表内容二', description: '尺寸演示' },
  ]
  return (
    <>
      <div className="list-demo">
          <RadioGroup value={size} onChange={setsize} optionType="button" size="sm">
            <RadioButton value="small">small</RadioButton>
            <RadioButton value="medium">medium</RadioButton>
            <RadioButton value="large">large</RadioButton>
          </RadioGroup>
          <List header="尺寸" bordered size={size} dataSource={items} />
        </div>
    </>
  )
}`,
};
export const actionsCodes: DemoCodes = {
  vue3: `<script setup>
import { List, ListItem, ListItemMeta } from 'yp-plus'
</script>

<template>
  <YpList header="操作列表" bordered>
    <YpListItem
      v-for="i in 3"
      :key="i"
      :actions="['操作一', '操作二']"
      extra="额外信息"
    >
      <YpListItemMeta
        :image="'https://tdesign.gtimg.com/demo/demo-image-1.png'"
        :title="\`列表内容 \${i}\`"
        description="列表内容描述列表内容描述"
      />
    </YpListItem>
  </YpList>
</template>`,
  vue2: `<script>
import { List, ListItem, ListItemMeta } from 'yp-ui'
</script>

<template>
  <yp-list header="操作列表" bordered>
    <yp-list-item
      v-for="i in 3"
      :key="i"
      :actions="['操作一', '操作二']"
      extra="额外信息"
    >
      <yp-list-item-meta
        :image="'https://tdesign.gtimg.com/demo/demo-image-1.png'"
        :title="\`列表内容 \${i}\`"
        description="列表内容描述列表内容描述"
      />
    </yp-list-item>
  </yp-list>
</template>`,
  react: `import { List, ListItem, ListItemMeta } from 'yp-react'

export function Demo() {
  return (
    <>
      <List header="操作列表" bordered>
          <ListItem
            vFor="i in 3"
            key={i}
            actions={['操作一', '操作二']}
            extra="额外信息"
          >
            <ListItemMeta
              image={'https://tdesign.gtimg.com/demo/demo-image-1.png'}
              title={\`列表内容 \${i}\`}
              description="列表内容描述列表内容描述" />
          </ListItem>
        </List>
    </>
  )
}`,
};
export const loadingCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { List } from 'yp-plus'

const asyncLoading = ref('load-more')
const items = ref([ { key: 1, title: '列表内容一', description: '异步加载' }, { key: 2, title: '列表内容二', description: '异步加载' },
])
function onLoadMore() { asyncLoading.value = 'loading'
window.setTimeout(() => { const start = items.value.length items.value.push( { key: start + 1, title: \`列表内容 \${start + 1}\`, description: '新加载的数据', }, { key: start + 2, title: \`列表内容 \${start + 2}\`, description: '新加载的数据', }, )
asyncLoading.value = 'load-more' }, 800)
}
</script>

<template>
  <YpList
    header="加载更多"
    bordered
    :data-source="items"
    :async-loading="asyncLoading"
    @load-more="onLoadMore"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { List } from 'yp-ui'

const asyncLoading = ref('load-more')
const items = ref([ { key: 1, title: '列表内容一', description: '异步加载' }, { key: 2, title: '列表内容二', description: '异步加载' },
])
function onLoadMore() { asyncLoading.value = 'loading'
window.setTimeout(() => { const start = items.value.length items.value.push( { key: start + 1, title: \`列表内容 \${start + 1}\`, description: '新加载的数据', }, { key: start + 2, title: \`列表内容 \${start + 2}\`, description: '新加载的数据', }, )
asyncLoading.value = 'load-more' }, 800)
}
</script>

<template>
  <yp-list
    header="加载更多"
    bordered
    :data-source="items"
    :async-loading="asyncLoading"
    @load-more="onLoadMore"
  />
</template>`,
  react: `import { useState } from 'react'
import { List } from 'yp-react'

export function Demo() {
  const [asyncLoading, setAsyncLoading] = useState('load-more')
const [items, setItems] = useState([ { key: 1, title: '列表内容一', description: '异步加载' }, { key: 2, title: '列表内容二', description: '异步加载' },
])
function onLoadMore() { asyncLoading.value = 'loading'
window.setTimeout(() => { const start = items.value.length items.value.push( { key: start + 1, title: \`列表内容 \${start + 1}\`, description: '新加载的数据', }, { key: start + 2, title: \`列表内容 \${start + 2}\`, description: '新加载的数据', }, )
asyncLoading.value = 'load-more' }, 800)
  }
return (
    <>
      <List
          header="加载更多"
          bordered
          dataSource={items}
          asyncLoading={asyncLoading}
          onLoadMore={onLoadMore} />
    </>
  )
}`,
};
