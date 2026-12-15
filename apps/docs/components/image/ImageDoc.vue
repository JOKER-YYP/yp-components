<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Shape from "./shape.vue";
import Gallery from "./gallery.vue";
import Fallback from "./fallback.vue";
import Lazy from "./lazy.vue";
import Preview from "./preview.vue";
import {
  basicCodes,
  shapeCodes,
  galleryCodes,
  fallbackCodes,
  lazyCodes,
  previewCodes,
} from "./codes";
import { imagePropRows, imageEventRows, imageSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Image 图片</h1>
    <p class="demo-intro">图片展示、状态与预览。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="不同填充模式">不同填充模式</h2>
      <p class="demo-desc">
        <code>fit</code> / <code>objectFit</code> 对应
        <code>object-fit</code>，默认 <code>fill</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="不同形状">不同形状</h2>
      <p class="demo-desc"><code>shape</code>：square / round / circle。</p>
      <DemoBlock :codes="shapeCodes"><Shape /></DemoBlock>
      <h2 id="图集与浮层">图集与浮层</h2>
      <p class="demo-desc">
        <code>gallery</code> 显示图集角标； <code>overlayContent</code> +
        <code>overlayTrigger</code> 浮层。
      </p>
      <DemoBlock :codes="galleryCodes"><Gallery /></DemoBlock>
      <h2 id="加载失败">加载失败</h2>
      <p class="demo-desc">
        <code>fallback</code> / <code>fallbackSrc</code> 兜底图；亦可
        <code>#error</code>
      </p>
      <DemoBlock :codes="fallbackCodes"><Fallback /></DemoBlock>
      <h2 id="懒加载">懒加载</h2>
      <p class="demo-desc">
        <code>lazy</code> 使用原生 <code>loading="lazy"</code>
      </p>
      <DemoBlock :codes="lazyCodes"><Lazy /></DemoBlock>
      <h2 id="图片预览">图片预览</h2>
      <p class="demo-desc">
        <code>preview</code> 开启预览；支持缩放/旋转、ESC、遮罩关闭；
        <code>previewSrcList</code> 多图切换。
      </p>
      <DemoBlock :codes="previewCodes"><Preview /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="image-api">Image API</h2>
      <ApiTable title="Image Props" :rows="imagePropRows" />
      <ApiTable title="Image Events" :rows="imageEventRows" />
      <ApiTable title="Image Slots" :rows="imageSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>缩略图、商品图、头像</li>
        <li>点击放大预览 / 图集浏览</li>
      </ul>
      <h2 id="别名说明">别名说明</h2>
      <ul>
        <li><code>objectFit</code>（Naive）→ <code>fit</code></li>
        <li><code>fallbackSrc</code>（Naive）→ <code>fallback</code></li>
        <li><code>previewSrcList</code>（EP）驱动组图预览</li>
        <li><code>previewDisabled</code>（Naive）关闭预览</li>
        <li>默认 <code>preview=false</code>（opt-in）；默认开启需显式打开</li>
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
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 14px;
}
</style>
