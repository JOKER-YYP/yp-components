<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import { basicCodes } from './codes'
import { contextMenuPropRows, contextMenuEventRows } from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>ContextMenu 右键菜单</h1>
    <p class="demo-intro">
      在鼠标坐标弹出菜单，适合表格行、文件树、桌面空白区；也可调用 open(x, y)。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <ApiTable title="Props" :rows="contextMenuPropRows" />
      <ApiTable title="Events" :rows="contextMenuEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <ul>
        <li>与 Dropdown trigger=contextmenu 不同：本组件按鼠标坐标定位</li>
        <li>expose：open(x, y) / close()</li>
      </ul>
    </div>
  </div>
</template>
