<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Types from "./types.vue";
import Fit from "./fit.vue";
import Fallback from "./fallback.vue";
import Scale from "./scale.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  typesCodes,
  fitCodes,
  fallbackCodes,
  scaleCodes,
  extraCodes,
} from "./codes";
import {
  avatarPropRows,
  avatarGroupPropRows,
  avatarEventRows,
  avatarSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Avatar 头像</h1>
    <p class="demo-intro">用来代表用户或事物，支持图片、图标与字符。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        三种预设尺寸与自定义像素；形状支持圆形与方形（含 <code>round</code>）。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="类型">类型</h2>
      <p class="demo-desc">
        图标、字符、图片；可用 <code>color</code> / <code>bordered</code>；可用
        <code>image</code> 别名。
      </p>
      <DemoBlock :codes="typesCodes"><Types /></DemoBlock>
      <h2 id="自适应字符">字符自适应</h2>
      <p class="demo-desc">
        长字符自动缩放；可用 <code>gap</code> 控制左右留白。
      </p>
      <DemoBlock :codes="scaleCodes"><Scale /></DemoBlock>
      <h2 id="图片适应">图片适应</h2>
      <p class="demo-desc">
        <code>fit</code> / <code>objectFit</code> 控制 object-fit（EP /
        Naive）。
      </p>
      <DemoBlock :codes="fitCodes"><Fit /></DemoBlock>
      <h2 id="加载失败">加载失败</h2>
      <p class="demo-desc">
        失败回退到默认插槽；可用 <code>fallbackSrc</code> 备用图（Naive）。
      </p>
      <DemoBlock :codes="fallbackCodes"><Fallback /></DemoBlock>
      <h2 id="头像组">头像组</h2>
      <p class="demo-desc">
        <code>max</code> / <code>maxCount</code> 折叠；<code>cascading</code>
        控制层叠；组内可继承 size/shape。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="avatar-api">Avatar API</h2>
      <ApiTable title="Avatar Props" :rows="avatarPropRows" />
      <ApiTable title="Avatar Events" :rows="avatarEventRows" />
      <ApiTable title="Avatar Slots" :rows="avatarSlotRows" />
      <ApiTable title="AvatarGroup Props" :rows="avatarGroupPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>用户资料、评论作者、通知列表</li>
        <li>成员堆叠展示（AvatarGroup）</li>
        <li>图片失败时需要字符 / 图标回退</li>
      </ul>
      <h2 id="对照">对照要点</h2>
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
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
}
</style>
