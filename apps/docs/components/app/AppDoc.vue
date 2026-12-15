<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import UseAppDemo from "./use-app.vue";
import Config from "./config.vue";
import { basicCodes, useAppCodes, configCodes } from "./codes";
import { appPropRows, appHookRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>App 应用根节点</h1>
    <p class="demo-intro">应用顶层包裹组件。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        在应用最外层包裹 <code>YpApp</code>，获得
        <code>.yp-app</code> 基础样式重置。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="useApp">useApp</h2>
      <p class="demo-desc">
        在子组件中调用 <code>useApp</code> 获取 <code>message</code> /
        <code>notification</code> / <code>modal</code>
      </p>
      <DemoBlock :codes="useAppCodes"><UseAppDemo /></DemoBlock>
      <h2 id="反馈配置">反馈配置</h2>
      <p class="demo-desc">
        通过 <code>message</code> /
        <code>notification</code> 写入全局反馈默认项； <code>max</code> 会映射为
        <code>maxCount</code>
      </p>
      <DemoBlock :codes="configCodes"><Config /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="app-api">App API</h2>
      <ApiTable title="App Props" :rows="appPropRows" />
      <ApiTable title="useApp" :rows="appHookRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要统一根节点排版重置时</li>
        <li>
          希望用 <code>useApp</code> 调用 message / notification /
          modal，而无需手写 contextHolder（场景）
        </li>
        <li>在 App 层配置反馈默认 duration / placement / maxCount</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>
          与 ConfigProvider 一起用时：先 ConfigProvider 再 App（ 文档顺序）
        </li>
        <li>
          <code>component={false}</code> 时不渲染根 DOM，也不会挂上
          <code>.yp-app</code> 重置样式
        </li>
        <li>
          全局 message/notification 配置是进程级单例；多 App
          并存时后挂载者会覆盖
        </li>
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
</style>
