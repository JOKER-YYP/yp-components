<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import { basicCodes } from './codes'
import { copyPropRows, copyEventRows } from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>Copy 一键复制</h1>
    <p class="demo-intro">轻量复制按钮，可复用到对话、代码、分享文案等场景。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <ApiTable title="Props" :rows="copyPropRows" />
      <ApiTable title="Events" :rows="copyEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <ul>
        <li>优先使用 Clipboard API，失败时回退 execCommand</li>
        <li>可与 Markdown / Bubble footer 组合</li>
      </ul>
    </div>
  </div>
</template>
