<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Image from "./image.vue";
import Types from "./types.vue";
import Custom from "./custom.vue";
import Size from "./size.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  imageCodes,
  typesCodes,
  customCodes,
  sizeCodes,
  extraCodes,
} from "./codes";
import { emptyPropRows, emptySlotRows, emptyStaticRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Empty 空状态</h1>
    <p class="demo-intro">无数据时的占位展示。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="插图">插图样式 / 尺寸 / 隐藏</h2>
      <DemoBlock :codes="imageCodes"><Image /></DemoBlock>
      <h2 id="场景类型">场景类型</h2>
      <DemoBlock :codes="typesCodes"><Types /></DemoBlock>
      <h2 id="自定义图标">自定义图标 / 图片</h2>
      <p class="demo-note">
        <code>image</code> 传图片 URL；或用 <code>#image</code> /
        <code>#icon</code> 插槽完全自定义。
      </p>
      <DemoBlock :codes="customCodes"><Custom /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="底部操作">底部操作</h2>
      <p class="demo-note">
        默认插槽 / <code>extra</code> / <code>action</code> /
        <code>footer</code> 作为底部操作区，不再占用描述位。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="empty-api">Empty API</h2>
      <ApiTable title="Empty Props" :rows="emptyPropRows" />
      <ApiTable title="Empty Slots" :rows="emptySlotRows" />
      <ApiTable title="Empty 静态属性" :rows="emptyStaticRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>列表、表格、搜索结果为空</li>
        <li>引导用户下一步操作</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          插图：EP·Ant·<code>image</code>（URL / 节点）；<code
            >PRESENTED_IMAGE_DEFAULT/SIMPLE</code
          >
        </li>
        <li>
          自定义：<code>image</code> URL，或 <code>#image</code> /
          <code>#icon</code> 插槽
        </li>
        <li>尺寸：<code>image-size</code>；Naive·<code>size</code></li>
        <li>场景：<code>type</code>（empty/success/fail）</li>
        <li>底部：EP default / <code>extra</code> / <code>action</code></li>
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
