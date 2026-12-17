<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import { basicCodes } from './codes'
import { markdownPropRows } from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>Markdown</h1>
    <p class="demo-intro">
      轻量 Markdown 渲染（无第三方依赖）：标题、列表、加粗、代码块、链接等常用子集。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <ApiTable title="Props" :rows="markdownPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <ul>
        <li>默认转义 HTML，不执行原始标签</li>
        <li>可与 Bubble / StreamText 组合展示 AI 回答</li>
      </ul>
    </div>
  </div>
</template>
