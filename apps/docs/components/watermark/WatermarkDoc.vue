<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import ImageDemo from "./image.vue";
import Custom from "./custom.vue";
import { basicCodes, extraCodes, imageCodes, customCodes } from "./codes";
import {
  watermarkPropRows,
  watermarkEventRows,
  watermarkSlotRows,
  watermarkExposeRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Watermark 水印</h1>
    <p class="demo-intro">给页面或区域添加文字/图片水印。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">默认斜向文字水印，覆盖插槽内容区域。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="多行文案">多行文案</h2>
      <p class="demo-desc">
        <code>content</code> 传数组即可多行；可用 <code>font</code> /
        <code>lineSpace</code> 调整样式。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="图片水印">图片水印</h2>
      <p class="demo-desc">
        <code>image</code> 优先绘制；建议同时传
        <code>content</code> 作失败回退。
      </p>
      <DemoBlock :codes="imageCodes"><ImageDemo /></DemoBlock>
      <h2 id="自定义">间距 / 旋转 / 透明度</h2>
      <p class="demo-desc">
        <code>gap</code>、<code>rotate</code>、<code>alpha</code>、<code
          >cross</code
        >
      </p>
      <DemoBlock :codes="customCodes"><Custom /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="watermark-api">Watermark API</h2>
      <ApiTable title="Watermark Props" :rows="watermarkPropRows" />
      <ApiTable title="Watermark Events" :rows="watermarkEventRows" />
      <ApiTable title="Watermark Slots" :rows="watermarkSlotRows" />
      <ApiTable title="Watermark Exposes" :rows="watermarkExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>敏感文档预览、内部系统标识</li>
        <li>需要图片 Logo 水印或多行责任人信息时</li>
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
