<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import ButtonPlayground from "../../.vitepress/theme/components/ButtonPlayground.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import IconDemo from "./icon.vue";
import Ghost from "./ghost.vue";
import Block from "./block.vue";
import Theme from "./theme.vue";
import Status from "./status.vue";
import Size from "./size.vue";
import Shape from "./shape.vue";
import Plain from "./plain.vue";
import LinkDemo from "./link.vue";
import ColorDemo from "./color.vue";
import TagDemo from "./tag.vue";
import GroupBasic from "./group-basic.vue";
import GroupSize from "./group-size.vue";
import GroupType from "./group-type.vue";
import GroupVertical from "./group-vertical.vue";
import {
  basicCodes,
  plainCodes,
  linkCodes,
  iconCodes,
  ghostCodes,
  blockCodes,
  themeCodes,
  colorCodes,
  statusCodes,
  sizeCodes,
  shapeCodes,
  tagCodes,
  groupBasicCodes,
  groupSizeCodes,
  groupTypeCodes,
  groupVerticalCodes,
} from "./codes";
import {
  buttonEventRows,
  buttonPropRows,
  buttonSlotRows,
  buttonGroupPropRows,
  buttonGroupSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="button-doc">
    <h1>Button 按钮</h1>
    <p class="demo-intro">常用的操作按钮。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <ButtonPlayground />
      <h2 id="基础按钮">基础按钮</h2>
      <p>填充 / 描边 / 虚框 / 文字。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="朴素按钮">朴素按钮</h2>
      <p><code>plain</code>：浅底描边，强调弱于填充。</p>
      <DemoBlock :codes="plainCodes"><Plain /></DemoBlock>
      <h2 id="链接与文字">链接与文字</h2>
      <p>
        <code>link</code> / <code>text</code> / <code>bg</code>，以及
        <code>quaternary</code> / <code>secondary</code> / <code>strong</code>
      </p>
      <DemoBlock :codes="linkCodes"><LinkDemo /></DemoBlock>
      <h2 id="图标按钮">图标按钮</h2>
      <DemoBlock :codes="iconCodes"><IconDemo /></DemoBlock>
      <h2 id="幽灵按钮">幽灵按钮</h2>
      <DemoBlock :codes="ghostCodes"><Ghost /></DemoBlock>
      <h2 id="block-按钮">Block 按钮</h2>
      <DemoBlock :codes="blockCodes"><Block /></DemoBlock>
      <h2 id="不同颜色主题">不同颜色主题</h2>
      <DemoBlock :codes="themeCodes"><Theme /></DemoBlock>
      <h2 id="自定义颜色">自定义颜色</h2>
      <p><code>color</code>：传入自定义色值并自动推导状态色。</p>
      <DemoBlock :codes="colorCodes"><ColorDemo /></DemoBlock>
      <h2 id="不同状态">不同状态</h2>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
      <h2 id="不同尺寸">不同尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="不同形状">不同形状</h2>
      <DemoBlock :codes="shapeCodes"><Shape /></DemoBlock>
      <h2 id="自定义标签">自定义标签</h2>
      <p><code>tag</code> / <code>tag</code>：可渲染为 button / a / div。</p>
      <DemoBlock :codes="tagCodes"><TagDemo /></DemoBlock>
      <h2 id="按钮组">按钮组</h2>
      <p>将多个按钮合并为一组；相邻边框贴合。</p>
      <DemoBlock :codes="groupBasicCodes"><GroupBasic /></DemoBlock>
      <h2 id="按钮组尺寸">按钮组尺寸</h2>
      <p>组上的 <code>size</code> 会统一覆盖子按钮尺寸。</p>
      <DemoBlock :codes="groupSizeCodes"><GroupSize /></DemoBlock>
      <h2 id="按钮组类型">按钮组类型 / 主题</h2>
      <p><code>type</code> 与 <code>theme</code> 均可在组上统一设定。</p>
      <DemoBlock :codes="groupTypeCodes"><GroupType /></DemoBlock>
      <h2 id="垂直按钮组">垂直按钮组</h2>
      <p><code>vertical</code> / <code>direction="vertical"</code></p>
      <DemoBlock :codes="groupVerticalCodes"><GroupVertical /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Button Props" :rows="buttonPropRows" />
      <ApiTable title="Button Events" :rows="buttonEventRows" />
      <ApiTable title="Button Slots" :rows="buttonSlotRows" />
      <ApiTable title="ButtonGroup Props" :rows="buttonGroupPropRows" />
      <ApiTable title="ButtonGroup Slots" :rows="buttonGroupSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="button-api">Button API</h2>
      <p class="demo-intro">完整属性说明如下（与示例页底部一致）。</p>
      <ApiTable title="Button Props" :rows="buttonPropRows" />
      <ApiTable title="Button Events" :rows="buttonEventRows" />
      <ApiTable title="Button Slots" :rows="buttonSlotRows" />
      <h2 id="button-group-api">ButtonGroup API</h2>
      <ApiTable title="ButtonGroup Props" :rows="buttonGroupPropRows" />
      <ApiTable title="ButtonGroup Slots" :rows="buttonGroupSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <p>标记一个操作命令，响应用户点击并触发业务逻辑。</p>
      <ul>
        <li>主按钮：一个操作区域最多一个</li>
        <li>默认 / 描边：次要操作</li>
        <li>虚线：添加配置项</li>
        <li>文字 / 链接：最弱强调或导航</li>
        <li>危险：删除等需谨慎的操作</li>
        <li>幽灵：复杂背景上的反色按钮</li>
        <li>加载：异步提交防重复点击</li>
        <li>按钮组：同一操作集合需要视觉合并时使用 ButtonGroup</li>
      </ul>
    </div>
  </div>
</template>
<style scoped>
.button-doc :deep(h1) {
  margin-top: 0;
}
.button-doc :deep(h2) {
  margin-top: 2rem;
  border-top: 0;
}
</style>
