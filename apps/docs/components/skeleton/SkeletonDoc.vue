<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Animated from "./animated.vue";
import Avatar from "./avatar.vue";
import TemplateDemo from "./template.vue";
import Loading from "./loading.vue";
import Theme from "./theme.vue";
import Items from "./items.vue";
import {
  basicCodes,
  animatedCodes,
  avatarCodes,
  templateCodes,
  loadingCodes,
  themeCodes,
  itemsCodes,
} from "./codes";
import {
  skeletonPropRows,
  skeletonSlotRows,
  skeletonItemPropRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Skeleton 骨架屏</h1>
    <p class="demo-intro">在内容加载完成前展示占位结构。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="动画">动画</h2>
      <p class="demo-note">
        <code>active</code> / EP·<code>animated</code>；<code
          >animation="gradient|flashed|none"</code
        >
      </p>
      <DemoBlock :codes="animatedCodes"><Animated /></DemoBlock>
      <h2 id="头像">头像 / 段落</h2>
      <DemoBlock :codes="avatarCodes"><Avatar /></DemoBlock>
      <h2 id="自定义">自定义模板</h2>
      <p class="demo-note">
        <code>#template</code> + <code>SkeletonItem</code>
      </p>
      <DemoBlock :codes="templateCodes"><TemplateDemo /></DemoBlock>
      <h2 id="加载态">加载态切换</h2>
      <p class="demo-note">
        <code>loading</code> 控制骨架与真实内容；<code>throttle</code> /
        <code>delay</code> 避免闪烁。
      </p>
      <DemoBlock :codes="loadingCodes"><Loading /></DemoBlock>
      <h2 id="主题">主题预设</h2>
      <p class="demo-note">
        <code>theme</code>：text / avatar / paragraph / avatar-text / tab /
        article。
      </p>
      <DemoBlock :codes="themeCodes"><Theme /></DemoBlock>
      <h2 id="单元">骨架单元</h2>
      <p class="demo-note">
        <code>SkeletonItem</code> 与 单块（<code>text</code> /
        <code>circle</code> / <code>width</code> / <code>height</code>）。
      </p>
      <DemoBlock :codes="itemsCodes"><Items /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="skeleton-api">Skeleton API</h2>
      <ApiTable title="Skeleton Props" :rows="skeletonPropRows" />
      <ApiTable title="Skeleton Slots" :rows="skeletonSlotRows" />
      <ApiTable title="SkeletonItem Props" :rows="skeletonItemPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>列表、卡片等首次加载，降低布局抖动</li>
        <li>接口较快时配合 throttle/delay，避免骨架闪一下</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          动画：<code>active</code>；EP·<code>animated</code>；<code
            >animation</code
          >
        </li>
        <li>
          结构：Ant avatar/title/paragraph；EP rows + template；TD
          theme/rowCol；单块
        </li>
        <li>延迟：<code>throttle</code>；<code>delay</code></li>
        <li>重复：<code>count</code>；<code>repeat</code></li>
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
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 14px;
}
</style>
