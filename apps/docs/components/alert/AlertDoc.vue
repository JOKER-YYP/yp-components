<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Closable from "./closable.vue";
import Effect from "./effect.vue";
import Banner from "./banner.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  closableCodes,
  effectCodes,
  bannerCodes,
  extraCodes,
} from "./codes";
import { alertPropRows, alertEventRows, alertSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Alert 警告提示</h1>
    <p class="demo-intro">静态展示的警告信息条。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        支持 <code>type</code> / <code>theme</code>；<code>error</code> 映射为
        <code>danger</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="可关闭">可关闭</h2>
      <DemoBlock :codes="closableCodes"><Closable /></DemoBlock>
      <h2 id="主题外观">light / outlined / dark</h2>
      <DemoBlock :codes="effectCodes"><Effect /></DemoBlock>
      <h2 id="通栏与居中">通栏 banner / 居中 center</h2>
      <DemoBlock :codes="bannerCodes"><Banner /></DemoBlock>
      <h2 id="图标与操作">图标 / 操作区</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="alert-api">Alert API</h2>
      <ApiTable title="Alert Props" :rows="alertPropRows" />
      <ApiTable title="Alert Events" :rows="alertEventRows" />
      <ApiTable title="Alert Slots" :rows="alertSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>页面内持续展示的说明、结果或风险提示</li>
        <li>顶部通栏提醒（banner）</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          类型：Ant·EP·<code>type</code>；<code>theme</code>；<code>error</code>→
          <code>danger</code>
        </li>
        <li>标题：<code>message</code> / <code>title</code></li>
        <li>
          关闭：<code>closable</code>·<code>close-text</code>；<code
            >closeBtn</code
          >
        </li>
        <li>
          外观：<code>effect</code>（light/dark）；<code>variant</code>
          （filled/outlined）
        </li>
        <li>操作区：<code>action</code>；<code>operation</code></li>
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
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
