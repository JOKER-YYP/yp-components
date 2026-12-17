<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import { basicCodes } from './codes'
import { infiniteScrollPropRows, infiniteScrollEventRows } from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>InfiniteScroll 触底加载</h1>
    <p class="demo-intro">信息流、会话历史等场景的触底加载；可指定滚动容器。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <ApiTable title="Props" :rows="infiniteScrollPropRows" />
      <ApiTable title="Events" :rows="infiniteScrollEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <ul>
        <li>加载中请设置 loading，避免重复触发</li>
        <li>expose：check() 可手动复查</li>
      </ul>
    </div>
  </div>
</template>
