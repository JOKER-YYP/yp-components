<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Free from "./free.vue";
import { basicCodes, freeCodes } from "./codes";
import {
  imageCropPropRows,
  imageCropEventRows,
  imageCropMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>ImageCrop 图片裁切</h1>
    <p class="demo-intro">
      独立图片裁切组件。支持等比例锁定与自由调整裁剪形状；可配置拖动、缩放与缩放滑杆。
      与 Upload 组合请见 。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="等比例裁切">等比例裁切</h2>
      <p class="demo-note">
        <code>aspect</code> 为数字时锁定宽高比（默认 <code>1</code> 正方形）。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="自由裁切">自由裁切</h2>
      <p class="demo-note">
        <code>:aspect="false"</code> 可随意调整裁剪形状； <code>movable</code> /
        <code>resizable</code> / <code>zoomable</code> 控制交互。
      </p>
      <DemoBlock :codes="freeCodes"><Free /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="ImageCrop Props" :rows="imageCropPropRows" />
      <ApiTable title="ImageCrop Events" :rows="imageCropEventRows" />
      <ApiTable title="ImageCrop Methods" :rows="imageCropMethodRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="image-crop-api">ImageCrop API</h2>
      <ApiTable title="ImageCrop Props" :rows="imageCropPropRows" />
      <ApiTable title="ImageCrop Events" :rows="imageCropEventRows" />
      <ApiTable title="ImageCrop Methods" :rows="imageCropMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>头像、封面等需要裁切后再用</li>
        <li>需要固定比例或自由框选区域</li>
      </ul>
      <h2 id="与-upload-组合">与 Upload 组合</h2>
      <ul>
        <li>
          用 <code>YpImgCrop</code> 包裹 <code>YpUpload</code>，内部复用本组件
        </li>
        <li>详见 <a href="/component/upload#上传前裁切图片">Upload 文档</a></li>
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
