<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import Dashboard from './dashboard.vue'
import { basicCodes, dashboardCodes } from './codes'
import {
  gridLayoutPropRows,
  gridItemPropRows,
  gridLayoutEventRows,
} from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>GridLayout 栅格布局</h1>
    <p class="demo-intro">
      可拖拽、可自由排布的仪表盘栅格（参考禅道首页）。通过
      <code>layout</code> 描述卡片位置，标题栏加
      <code>yp-grid-item__drag</code> 作为拖拽手柄。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">拖拽卡片标题栏换位；布局变化同步 <code>v-model:layout</code>。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="缩放与固定">缩放、约束与固定</h2>
      <p class="demo-desc">
        开启 <code>is-resizable</code> 后可拖右下角缩放；支持
        <code>minW/minH/maxW/maxH</code> 与 <code>static</code> 固定卡；
        <code>v-model:layout</code> 会随缩放实时更新。
      </p>
      <DemoBlock :codes="dashboardCodes"><Dashboard /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="grid-layout-api">GridLayout API</h2>
      <ApiTable title="GridLayout Props" :rows="gridLayoutPropRows" />
      <ApiTable title="GridItem Props" :rows="gridItemPropRows" />
      <ApiTable title="Events" :rows="gridLayoutEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>运营后台 / 项目管理「我的地盘」式首页</li>
        <li>需要用户自定义卡片位置并持久化 layout</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>推荐用 <code>dragHandle=".yp-grid-item__drag"</code>，避免拖卡片正文误触</li>
        <li><code>is-resizable</code> 开启后右下角出现缩放手柄；可用 <code>minW/minH/maxW/maxH</code> 限制</li>
        <li><code>static</code> 卡片不参与拖拽与缩放，适合公告、导航等固定块</li>
        <li>将 <code>layout</code> 存到 localStorage / 接口即可记住排布</li>
      </ul>
    </div>
  </div>
</template>