<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Imperative from "./imperative.vue";
import Nprogress from "./nprogress.vue";
import Status from "./status.vue";
import {
  basicCodes,
  imperativeCodes,
  nprogressCodes,
  statusCodes,
} from "./codes";
import {
  loadingBarPropRows,
  loadingBarProviderPropRows,
  loadingBarMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>LoadingBar 顶栏加载</h1>
    <p class="demo-intro">页面顶部细进度条，缓解异步等待焦虑。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">声明式展示；文档内用相对定位便于预览。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="命令式">命令式 API</h2>
      <p class="demo-note">
        通过 <code>start</code> / <code>finish</code> /
        <code>error</code> 控制进度。
      </p>
      <DemoBlock :codes="imperativeCodes"><Imperative /></DemoBlock>
      <h2 id="nprogress">NProgress 兼容</h2>
      <p class="demo-note">
        <code>set</code> / <code>inc</code> / <code>done</code> /
        <code>configure</code>（minimum、trickle、showSpinner、parent…）。
      </p>
      <DemoBlock :codes="nprogressCodes"><Nprogress /></DemoBlock>
      <h2 id="状态">状态色</h2>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="loading-bar-api">LoadingBar API</h2>
      <ApiTable title="LoadingBar Props" :rows="loadingBarPropRows" />
      <ApiTable
        title="LoadingBarProvider Props"
        :rows="loadingBarProviderPropRows"
      />
      <ApiTable title="loadingBar Methods" :rows="loadingBarMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>路由切换、异步请求的全局轻量反馈</li>
        <li>无法获知真实进度时的「安慰剂」进度</li>
      </ul>
      <h2 id="别名对照">四库 / 社区对照</h2>
      <ul>
        <li>
          EP / Ant / TD：无内置顶栏条，生态多用 NProgress → 本组件提供
          <code>set/inc/done/configure</code>
        </li>
        <li>挂载：<code>to</code> ≡ NProgress <code>parent</code></li>
      </ul>
    </div>
  </div>
</template>
<style scoped>
.component-doc :deep(h1) {
  margin-top: 0;
}
.component-doc :deep(h2) {
  margin-top: 2rem;
  border-top: 0;
}
.demo-note {
  margin: 0.5rem 0 1rem;
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 14px;
}
</style>
