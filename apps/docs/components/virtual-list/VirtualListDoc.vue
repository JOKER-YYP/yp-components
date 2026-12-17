<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import { basicCodes } from './codes'
import { virtualListPropRows } from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>VirtualList 虚拟列表</h1>
    <p class="demo-intro">定高虚拟滚动，适合长会话、大列表。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">下方演示渲染 2000 条，仅挂载可视区节点。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <ApiTable title="Props" :rows="virtualListPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <ul>
        <li>当前为定高模式；动态高度后续可扩展</li>
        <li>expose：scrollTo(index)</li>
      </ul>
    </div>
  </div>
</template>
