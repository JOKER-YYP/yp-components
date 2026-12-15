<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Icon from "./icon.vue";
import Status from "./status.vue";
import Level from "./level.vue";
import TypeDemo from "./type.vue";
import Download from "./download.vue";
import {
  basicCodes,
  extraCodes,
  iconCodes,
  statusCodes,
  levelCodes,
  typeCodes,
  downloadCodes,
} from "./codes";
import {
  qrcodePropRows,
  qrcodeEventRows,
  qrcodeSlotRows,
  qrcodeExposeRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>QRCode 二维码</h1>
    <p class="demo-intro">将文本编码为可扫描二维码。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">输入文本实时生成标准二维码。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="自定义颜色">自定义颜色与边框</h2>
      <p class="demo-desc">
        <code>color</code> / <code>bgColor</code>；
        <code>borderless</code>（TD）或 <code>:bordered="false"</code>（Ant）。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="带-icon">带 Icon</h2>
      <p class="demo-desc">
        中心 Logo 建议配合 <code>errorLevel="H"</code>，避免遮挡影响识别。
      </p>
      <DemoBlock :codes="iconCodes"><Icon /></DemoBlock>
      <h2 id="状态">不同状态</h2>
      <p class="demo-desc">
        <code>status</code>：active / loading / expired / scanned；过期可
        <code>@refresh</code>
      </p>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
      <h2 id="纠错等级">纠错等级</h2>
      <p class="demo-desc">
        <code>errorLevel</code>（Ant）/ <code>level</code>（TD）/
        <code>errorCorrectionLevel</code>（Naive）。
      </p>
      <DemoBlock :codes="levelCodes"><Level /></DemoBlock>
      <h2 id="渲染类型">渲染类型</h2>
      <p class="demo-desc"><code>type="canvas" | "svg"</code></p>
      <DemoBlock :codes="typeCodes"><TypeDemo /></DemoBlock>
      <h2 id="下载">下载</h2>
      <p class="demo-desc">
        通过 expose <code>download</code> / <code>toDataURL</code> 导出图片。
      </p>
      <DemoBlock :codes="downloadCodes"><Download /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="qrcode-api">QRCode API</h2>
      <ApiTable title="QRCode Props" :rows="qrcodePropRows" />
      <ApiTable title="QRCode Events" :rows="qrcodeEventRows" />
      <ApiTable title="QRCode Slots" :rows="qrcodeSlotRows" />
      <ApiTable title="QRCode Exposes" :rows="qrcodeExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>分享链接、落地页、支付/登录二维码</li>
        <li>需要过期刷新、已扫描等状态反馈时</li>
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
  margin: 0 0 12px;
  font-size: 14px;
  color: var(--yp-color-text-secondary, #5c6778);
  line-height: 1.6;
}
.demo-desc code {
  font-size: 13px;
}
</style>
