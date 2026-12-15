<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Drag from "./drag.vue";
import PictureCard from "./picture-card.vue";
import ImgCropDemo from "./img-crop.vue";
import Limit from "./limit.vue";
import Directory from "./directory.vue";
import {
  basicCodes,
  extraCodes,
  dragCodes,
  pictureCardCodes,
  imgCropCodes,
  limitCodes,
  directoryCodes,
} from "./codes";
import {
  uploadPropRows,
  imgCropPropRows,
  uploadEventRows,
  uploadSlotRows,
  uploadMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Upload 上传</h1>
    <p class="demo-intro">文件选择、拖拽与列表管理。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础上传">基础上传</h2>
      <p class="demo-note">
        演示使用 <code>http-request</code> /
        <code>createMockUploadRequest</code> 模拟上传进度；真实环境可换成
        <code>action</code> 或自定义请求。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="多文件">多文件</h2>
      <p class="demo-note">
        <code>multiple</code> +
        <code>accept</code>；可用默认插槽自定义触发按钮。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="拖拽上传">拖拽上传</h2>
      <p class="demo-note">
        <code>drag</code> / <code>draggable</code>；React 可用
        <code>Upload.Dragger</code>
      </p>
      <DemoBlock :codes="dragCodes"><Drag /></DemoBlock>
      <h2 id="照片墙">照片墙</h2>
      <p class="demo-note">
        <code>list-type="picture-card"</code>（<code>image-card</code>）；配合
        <code>limit</code> 限制数量。
      </p>
      <DemoBlock :codes="pictureCardCodes"><PictureCard /></DemoBlock>
      <h2 id="上传前裁切图片">上传前裁切图片</h2>
      <p class="demo-note">
        用 <code>YpImgCrop</code> 包裹 <code>YpUpload</code> 组合调用。
        裁切能力与完整配置见
        <a href="/component/image-crop">ImageCrop 图片裁切</a>
      </p>
      <DemoBlock :codes="imgCropCodes"><ImgCropDemo /></DemoBlock>
      <h2 id="文件夹上传">文件夹上传</h2>
      <p class="demo-note">
        <code>directory</code> /
        <code>webkitdirectory</code
        >；选择文件夹后上传其中全部文件。列表展示相对路径。
      </p>
      <DemoBlock :codes="directoryCodes"><Directory /></DemoBlock>
      <h2 id="数量限制">数量限制</h2>
      <p class="demo-note">
        <code>maxCount</code> / <code>limit</code> / <code>max</code>；超出触发
        <code>exceed</code>
      </p>
      <DemoBlock :codes="limitCodes"><Limit /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Upload Props" :rows="uploadPropRows" />
      <ApiTable title="ImgCrop Props（组合用）" :rows="imgCropPropRows" />
      <ApiTable title="Upload Events" :rows="uploadEventRows" />
      <ApiTable title="Upload Slots" :rows="uploadSlotRows" />
      <ApiTable title="Upload Methods" :rows="uploadMethodRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="upload-api">Upload 上传 API</h2>
      <ApiTable title="Upload Props" :rows="uploadPropRows" />
      <ApiTable title="ImgCrop Props（组合用）" :rows="imgCropPropRows" />
      <ApiTable title="Upload Events" :rows="uploadEventRows" />
      <ApiTable title="Upload Slots" :rows="uploadSlotRows" />
      <ApiTable title="Upload Methods" :rows="uploadMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要选择 / 拖拽上传文件并维护列表状态</li>
        <li>
          对接后端 <code>action</code>，或用 <code>customRequest</code> /
          <code>httpRequest</code> 自定义
        </li>
      </ul>
      <h2 id="别名">跨库别名</h2>
      <ul>
        <li>
          <code>customRequest</code> ≡ <code>httpRequest</code>（EP）≡
          <code>requestMethod</code>（TD）
        </li>
        <li>
          <code>maxCount</code> ≡ <code>limit</code>（EP）≡
          <code>max</code>（Naive/TD）
        </li>
        <li><code>showUploadList</code> ≡ <code>showFileList</code></li>
        <li>
          <code>drag</code> ≡ <code>draggable</code>；React
          <code>Upload.Dragger</code>
        </li>
        <li><code>directory</code> ≡ <code>webkitdirectory</code></li>
        <li>
          上传前裁切：<code>YpImgCrop</code> 包裹
          <code>YpUpload</code>；独立裁切见
          <a href="/component/image-crop">ImageCrop</a>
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
