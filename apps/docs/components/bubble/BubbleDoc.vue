<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import MarkdownDemo from './markdown.vue'
import { basicCodes, markdownCodes } from './codes'
import { bubblePropRows, bubbleListPropRows } from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>Bubble 对话气泡</h1>
    <p class="demo-intro">
      DeepSeek 风格对话气泡：AI 无底色贴白底，用户浅紫蓝圆角气泡；默认可隐藏头像。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">BubbleList</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="markdown">Markdown + 复制</h2>
      <DemoBlock :codes="markdownCodes"><MarkdownDemo /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <ApiTable title="Bubble Props" :rows="bubblePropRows" />
      <ApiTable title="BubbleList Props" :rows="bubbleListPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <ul>
        <li>role=user 默认靠右浅色气泡；ai/assistant 靠左无气泡壳</li>
        <li>avatar 默认 false；默认插槽可塞 Markdown / StreamText</li>
      </ul>
    </div>
  </div>
</template>
