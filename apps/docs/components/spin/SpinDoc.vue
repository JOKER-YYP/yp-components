<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Size from "./size.vue";
import Tip from "./tip.vue";
import Delay from "./delay.vue";
import Fullscreen from "./fullscreen.vue";
import Percent from "./percent.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  sizeCodes,
  tipCodes,
  delayCodes,
  fullscreenCodes,
  percentCodes,
  extraCodes,
} from "./codes";
import {
  spinPropRows,
  spinSlotRows,
  spinMethodRows,
  spinServicePropRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Spin 加载中</h1>
    <p class="demo-intro">页面或区块的加载状态。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        包裹内容时显示遮罩与指示符；可用 <code>spinning</code> /
        <code>loading</code> / <code>show</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="文案">文案与仅文字</h2>
      <DemoBlock :codes="tipCodes"><Tip /></DemoBlock>
      <h2 id="延迟">延迟显示</h2>
      <p class="demo-note">
        <code>delay</code>
        内结束的短请求不会闪一下；用「长请求」可看到延迟后再出现的 Spin。
      </p>
      <DemoBlock :codes="delayCodes"><Delay /></DemoBlock>
      <h2 id="全屏">全屏与服务式</h2>
      <p class="demo-note">
        组件式 <code>fullscreen</code> + <code>lock</code>；或
        <code>createSpinService</code> / <code>$loading</code>（全屏单例）。
      </p>
      <DemoBlock :codes="fullscreenCodes"><Fullscreen /></DemoBlock>
      <h2 id="进度">进度 percent</h2>
      <DemoBlock :codes="percentCodes"><Percent /></DemoBlock>
      <h2 id="更多">遮罩 / 继承色 / 自定义指示符</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="spin-api">Spin API</h2>
      <ApiTable title="Spin Props" :rows="spinPropRows" />
      <ApiTable title="Spin Slots" :rows="spinSlotRows" />
      <ApiTable title="Spin 方法" :rows="spinMethodRows" />
      <ApiTable title="Spin.service Options" :rows="spinServicePropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>区块数据请求中，防止误操作</li>
        <li>整页提交/跳转时的全屏反馈</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          显隐：<code>spinning</code> / <code>loading</code> / <code>show</code>
        </li>
        <li>
          文案：<code>tip</code>·<code>description</code> / EP·<code>text</code>
          / <code>description</code>
        </li>
        <li>锁滚动：<code>lock</code> / <code>preventScrollThrough</code></li>
        <li>遮罩：<code>showOverlay</code>；背景 <code>background</code></li>
        <li>
          命令式：<code>ElLoading.service</code> → <code>Spin.service</code> /
          <code>$loading</code>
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
.demo-note {
  margin: 0.5rem 0 1rem;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
