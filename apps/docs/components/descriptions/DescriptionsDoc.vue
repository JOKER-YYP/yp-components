<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Config from "./config.vue";
import Bordered from "./bordered.vue";
import Layout from "./layout.vue";
import Column from "./column.vue";
import Size from "./size.vue";
import Colon from "./colon.vue";
import Extra from "./extra.vue";
import Item from "./item.vue";
import {
  basicCodes,
  configCodes,
  borderedCodes,
  layoutCodes,
  columnCodes,
  sizeCodes,
  colonCodes,
  extraCodes,
  itemCodes,
} from "./codes";
import { descriptionsPropRows, descriptionsItemPropRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Descriptions 描述列表</h1>
    <p class="demo-intro">成组展示只读字段。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础">基础</h2>
      <p class="demo-desc">
        默认无边框；使用 <code>DescriptionsItem</code> 声明字段，一行 2
        项，行末自动补满 <code>span</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="配置">配置</h2>
      <p class="demo-desc">
        可通过右侧配置切换 <code>bordered</code>（无边框 / 有边框）、
        <code>colon</code>、<code>size</code>、<code>layout</code>、<code
          >itemLayout</code
        >
      </p>
      <DemoBlock :codes="configCodes"><Config /></DemoBlock>
      <h2 id="边框">边框</h2>
      <p class="demo-desc">
        <code>bordered</code> 为表格式边框；关闭或不传则为无边框，亦可用
        <code>borderless</code>
      </p>
      <DemoBlock :codes="borderedCodes"><Bordered /></DemoBlock>
      <h2 id="布局方式">布局方式</h2>
      <p class="demo-desc">
        <code>layout</code> 控制整体排布；
        <code>itemLayout</code> 控制标签与内容的排列； <code>span</code> 在
        <code>layout=vertical</code> 时失效。
      </p>
      <DemoBlock :codes="layoutCodes"><Layout /></DemoBlock>
      <h2 id="自定义列数量">自定义列数量</h2>
      <p class="demo-desc">通过 <code>column</code> 控制一行展示的项数。</p>
      <DemoBlock :codes="columnCodes"><Column /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <p class="demo-desc"><code>size</code>：small / medium / large。</p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="冒号">冒号</h2>
      <p class="demo-desc">
        <code>colon</code> 控制标签后冒号；亦可用
        <code>separator</code> 自定义。
      </p>
      <DemoBlock :codes="colonCodes"><Colon /></DemoBlock>
      <h2 id="额外内容">标题额外内容</h2>
      <p class="demo-desc">
        <code>extra</code> / <code>#extra</code> 放置标题区右侧操作（Ant/EP）。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="items配置">items 配置</h2>
      <p class="demo-desc">
        亦可通过 <code>items</code> 数组配置；未占满的行会自动扩展最后一项
        <code>span</code>
      </p>
      <DemoBlock :codes="itemCodes"><Item /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="descriptions-api">Descriptions API</h2>
      <ApiTable title="Descriptions Props" :rows="descriptionsPropRows" />
      <ApiTable
        title="DescriptionsItem Props"
        :rows="descriptionsItemPropRows"
      />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>详情页、资料卡字段罗列</li>
        <li>订单摘要、审批单只读信息</li>
      </ul>
      <h2 id="别名说明">别名说明</h2>
      <ul>
        <li><code>border</code>（EP）→ <code>bordered</code></li>
        <li>
          <code>direction</code>（EP）/ <code>labelPlacement</code>（Naive）→
          <code>layout</code>
        </li>
        <li><code>content</code>（TD/Ant）↔ <code>value</code></li>
        <li><code>separator</code>（Naive）配合 <code>colon</code></li>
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
