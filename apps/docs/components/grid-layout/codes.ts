import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'

const layout = ref([
  { i: 'a', x: 0, y: 0, w: 4, h: 2 },
  { i: 'b', x: 4, y: 0, w: 4, h: 2 },
  { i: 'c', x: 8, y: 0, w: 4, h: 2 },
])
</script>

<template>
  <YpGridLayout v-model:layout="layout" :cols="12" :row-height="40">
    <YpGridItem v-for="item in layout" :key="item.i" :i="item.i">
      <div class="panel">
        <header class="yp-grid-item__drag">卡片 {{ item.i }}</header>
      </div>
    </YpGridItem>
  </YpGridLayout>
</template>`,
  vue2: '',
  react: `import { useState } from 'react'
import { GridLayout, GridItem } from 'yp-react'

export function Demo() {
  const [layout, setLayout] = useState([
    { i: 'a', x: 0, y: 0, w: 4, h: 2 },
    { i: 'b', x: 4, y: 0, w: 4, h: 2 },
  ])
  return (
    <GridLayout layout={layout} onLayoutChange={setLayout} cols={12} rowHeight={40}>
      {layout.map((item) => (
        <GridItem key={item.i} i={item.i}>
          <div className="yp-grid-item__drag">卡片 {item.i}</div>
        </GridItem>
      ))}
    </GridLayout>
  )
}`,
}

export const dashboardCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'

const layout = ref([
  { i: 'a', x: 0, y: 0, w: 4, h: 2, minW: 2, minH: 2, maxH: 5 },
  { i: 'b', x: 4, y: 0, w: 4, h: 2, minW: 2, minH: 2 },
  { i: 'c', x: 8, y: 0, w: 4, h: 2, static: true },
  { i: 'd', x: 0, y: 2, w: 6, h: 3, minW: 3, minH: 2 },
  { i: 'e', x: 6, y: 2, w: 6, h: 3, minW: 3, minH: 2 },
])
</script>

<template>
  <YpGridLayout
    v-model:layout="layout"
    :cols="12"
    :row-height="40"
    :is-resizable="true"
    drag-handle=".yp-grid-item__drag"
  >
    <YpGridItem
      v-for="item in layout"
      :key="item.i"
      :i="item.i"
      :static="item.static"
      :min-w="item.minW"
      :min-h="item.minH"
      :max-w="item.maxW"
      :max-h="item.maxH"
    >
      <div class="panel">
        <header :class="{ 'yp-grid-item__drag': !item.static }">
          卡片 {{ item.i }}
          <span>{{ item.static ? 'static' : item.w + '×' + item.h }}</span>
        </header>
      </div>
    </YpGridItem>
  </YpGridLayout>
</template>`,
  vue2: '',
  react: `import { useState } from 'react'
import { GridLayout, GridItem } from 'yp-react'

export function Demo() {
  const [layout, setLayout] = useState([
    { i: 'a', x: 0, y: 0, w: 4, h: 2, minW: 2, minH: 2 },
    { i: 'c', x: 8, y: 0, w: 4, h: 2, static: true },
  ])
  return (
    <GridLayout
      layout={layout}
      onLayoutChange={setLayout}
      cols={12}
      rowHeight={40}
      isResizable
      dragHandle=".yp-grid-item__drag"
    >
      {layout.map((item) => (
        <GridItem key={item.i} i={item.i} static={item.static} minW={item.minW} minH={item.minH}>
          <div className={item.static ? undefined : 'yp-grid-item__drag'}>
            {item.i} {item.static ? 'static' : \`\${item.w}×\${item.h}\`}
          </div>
        </GridItem>
      ))}
    </GridLayout>
  )
}`,
}