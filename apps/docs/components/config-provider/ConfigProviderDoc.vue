<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Token from "./token.vue";
import Direction from "./direction.vue";
import Disabled from "./disabled.vue";
import Nested from "./nested.vue";
import {
  basicCodes,
  extraCodes,
  tokenCodes,
  directionCodes,
  disabledCodes,
  nestedCodes,
} from "./codes";
import {
  configProviderPropRows,
  configProviderSlotRows,
  configProviderHookRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>ConfigProvider 全局配置</h1>
    <p class="demo-intro">为子树提供统一的尺寸、主题、语言、方向等上下文。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="尺寸配置">尺寸配置</h2>
      <p class="demo-desc">
        通过 <code>size</code> / <code>componentSize</code> 统一子树内
        Button、Input 等组件尺寸。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="主题">主题</h2>
      <p class="demo-desc">
        <code>theme="dark"</code> 切换暗色；最外层会同步
        <code>document.documentElement[data-theme]</code>
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="Design-Token">Design Token</h2>
      <p class="demo-desc">
        <code>theme.token</code> / <code>themeOverrides</code> 写入 CSS 变量（如
        <code>--yp-color-primary</code>），可局部换肤。
      </p>
      <DemoBlock :codes="tokenCodes"><Token /></DemoBlock>
      <h2 id="方向">方向</h2>
      <p class="demo-desc">
        <code>direction="rtl"</code> 开启从右到左布局（Ant）。
      </p>
      <DemoBlock :codes="directionCodes"><Direction /></DemoBlock>
      <h2 id="全局禁用">全局禁用</h2>
      <p class="demo-desc">
        <code>componentDisabled</code> /
        <code>disabled</code> 使子树内组件默认不可交互。
      </p>
      <DemoBlock :codes="disabledCodes"><Disabled /></DemoBlock>
      <h2 id="嵌套">嵌套合并</h2>
      <p class="demo-desc">
        内层 ConfigProvider 会与外层合并；<code>theme.inherit</code> 默认继承
        token。
      </p>
      <DemoBlock :codes="nestedCodes"><Nested /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="config-provider-api">ConfigProvider API</h2>
      <ApiTable title="ConfigProvider Props" :rows="configProviderPropRows" />
      <ApiTable title="ConfigProvider Slots" :rows="configProviderSlotRows" />
      <ApiTable title="useConfig" :rows="configProviderHookRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>应用根节点统一设置 size / theme / locale / direction</li>
        <li>局部区域试用暗色、紧凑尺寸或 Design Token</li>
        <li>与 App 联用：先 ConfigProvider 再 App</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>
          嵌套时仅最外层改写 <code>document</code> 的 <code>data-theme</code>
        </li>
        <li>
          <code>globalConfig</code> 会展平合并；<code>themeOverrides</code> 并入
          <code>theme.token</code>
        </li>
        <li>
          <code>message</code> / <code>notification</code> 也可在 App
          上配置，二者会写入同一套反馈默认项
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
.demo-desc {
  margin: 0.5rem 0 1rem;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
</style>
