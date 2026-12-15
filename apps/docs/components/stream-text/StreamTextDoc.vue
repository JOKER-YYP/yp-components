<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import Append from './append.vue'
import Control from './control.vue'
import { basicCodes, appendCodes, controlCodes } from './codes'
import {
  streamTextPropRows,
  streamTextEventRows,
  streamTextExposeRows,
} from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>StreamText 流式吐字</h1>
    <p class="demo-intro">
      按间隔逐字展示文本；<code>content</code> 尾部追加时可从已显示处继续，便于对接 SSE / 流式大模型。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        传入完整 <code>content</code>，调节 <code>speed</code>（毫秒）与 <code>chunk</code>。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="流式追加">流式追加</h2>
      <p class="demo-desc">
        模拟接口分段返回：仅对新追加的片段继续吐字。
      </p>
      <DemoBlock :codes="appendCodes"><Append /></DemoBlock>
      <h2 id="手动控制">手动控制</h2>
      <p class="demo-desc">
        <code>:active="false"</code> 后通过实例方法控制播放。
      </p>
      <DemoBlock :codes="controlCodes"><Control /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="stream-text-api">StreamText API</h2>
      <ApiTable title="Props" :rows="streamTextPropRows" />
      <ApiTable title="Events" :rows="streamTextEventRows" />
      <ApiTable title="Exposes" :rows="streamTextExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>AI 对话、助手回复的打字机效果</li>
        <li>流式接口（SSE）边收边展示</li>
      </ul>
      <h2 id="与对话示例">与对话示例</h2>
      <p>
        应用示例「AI 对话」中助手气泡使用
        <code>YpStreamText</code>，新回复 <code>:instant="false"</code>，历史消息
        <code>instant</code> 立即展示。
      </p>
    </div>
  </div>
</template>