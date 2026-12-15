<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Size from "./size.vue";
import Depth from "./depth.vue";
import Effect from "./effect.vue";
import ComponentDemo from "./component.vue";
import {
  basicCodes,
  sizeCodes,
  depthCodes,
  effectCodes,
  componentCodes,
} from "./codes";
import { iconPropRows, iconEventRows, iconSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Icon 图标</h1>
    <p class="demo-intro">
      语义化的 SVG 图标<strong>容器</strong>。YP
      <strong>不内置图标库</strong>（不同于 官方图标包），用法对齐 与 ：
      自行传入 SVG，或搭配 、 等第三方图标。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p>
        将 SVG（或图标组件）放入默认插槽；未设置
        <code>size</code> 时继承父级字号。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <p>
        支持语义尺寸 <code>sm/md/lg</code>、数字（px）以及 <code>em</code> 等
        CSS 单位。
      </p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="色阶-depth">色阶 depth</h2>
      <p><code>depth</code>：1 最深（正文色），5 最浅（占位色）。</p>
      <DemoBlock :codes="depthCodes"><Depth /></DemoBlock>
      <h2 id="旋转与加载">旋转与加载</h2>
      <p>
        <code>spin</code> 对应 <code>is-loading</code> /
        <code>spin</code>；<code>rotate</code> 为静态角度。
      </p>
      <DemoBlock :codes="effectCodes"><Effect /></DemoBlock>
      <h2 id="component-传入">component 传入</h2>
      <p>
        <code>component</code>：把图标组件作为 prop 传入，便于在脚本中配置。
      </p>
      <DemoBlock :codes="componentCodes"><ComponentDemo /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="icon-api">Icon API</h2>
      <ApiTable title="Icon Props" :rows="iconPropRows" />
      <ApiTable title="Icon Events" :rows="iconEventRows" />
      <ApiTable title="Icon Slots" :rows="iconSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="设计说明">设计说明</h2>
      <ul>
        <li>YP Icon 只负责尺寸、颜色、旋转等样式包装，不捆绑图标资源。</li>
        <li>
          业务侧按需引入图标（本地
          SVG、xicons、Iconify、各设计系统图标包均可）。
        </li>
        <li>
          与按钮、菜单等组合时，让图标
          <code>fill="currentColor"</code> 即可跟随文字色。
        </li>
      </ul>
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>按钮、导航、列表需要图形化操作或状态时</li>
        <li>需要统一控制一组图标的 size / color / spin</li>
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
