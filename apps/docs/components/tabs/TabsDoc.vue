<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Card from "./card.vue";
import Segment from "./segment.vue";
import Position from "./position.vue";
import Editable from "./editable.vue";
import Extra from "./extra.vue";
import Size from "./size.vue";
import {
  basicCodes,
  cardCodes,
  editableCodes,
  extraCodes,
  positionCodes,
  segmentCodes,
  sizeCodes,
} from "./codes";
import {
  tabPanePropRows,
  tabsEventRows,
  tabsPropRows,
  tabsSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Tabs 标签页</h1>
    <p class="demo-intro">选项卡切换内容区域。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="卡片样式">卡片 / 边框卡</h2>
      <p class="demo-note">
        <code>card</code> / <code>border-card</code>；<code>theme="card"</code>
      </p>
      <DemoBlock :codes="cardCodes"><Card /></DemoBlock>
      <h2 id="分段">分段</h2>
      <p class="demo-note">分段类型的标签页。 <code>type="segment"</code></p>
      <DemoBlock :codes="segmentCodes"><Segment /></DemoBlock>
      <h2 id="位置">页签位置</h2>
      <p class="demo-note">
        <code>tabPosition</code> / <code>placement</code>：top / right / bottom
        / left。
      </p>
      <DemoBlock :codes="positionCodes"><Position /></DemoBlock>
      <h2 id="增删">增删页签</h2>
      <p class="demo-note">
        <code>editable</code> / <code>addable</code> +
        <code>closable</code>；开启
        <code>renamable</code> 后双击标题可改名；监听 <code>edit</code> /
        <code>rename</code> / <code>add</code> / <code>close</code>
      </p>
      <DemoBlock :codes="editableCodes"><Editable /></DemoBlock>
      <h2 id="额外区">额外操作与居中</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="尺寸">尺寸 / 均分 / 动画</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="tabs-api">Tabs API</h2>
      <ApiTable title="Tabs Props" :rows="tabsPropRows" />
      <ApiTable title="Tabs Slots" :rows="tabsSlotRows" />
      <ApiTable title="Tabs Events" :rows="tabsEventRows" />
      <ApiTable title="TabPane Props" :rows="tabPanePropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>同一视图下多面板切换</li>
        <li>设置页、详情页分区</li>
        <li>可动态增删的工作台标签</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          激活值：<code>activeKey</code>；EP·TD·<code>v-model</code> /
          <code>value</code>
        </li>
        <li>
          类型：<code>line/card/editable-card</code>；<code>card/border-card</code>；<code>theme</code>；<code>bar/line/card/segment</code>（分段胶囊）
        </li>
        <li>位置：EP·<code>tabPosition</code>；TD·<code>placement</code></li>
        <li>额外区：<code>tabBarExtraContent</code>；<code>action</code></li>
        <li>
          面板 key：本库 <code>tabKey</code>；EP·<code>name</code>；<code
            >value</code
          >
        </li>
        <li>未对齐：Ant「更多」折叠菜单、拖拽排序（可后续扩展）</li>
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
