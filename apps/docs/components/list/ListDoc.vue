<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Bordered from "./bordered.vue";
import Stripe from "./stripe.vue";
import Layout from "./layout.vue";
import Actions from "./actions.vue";
import Loading from "./loading.vue";
import Size from "./size.vue";
import {
  basicCodes,
  borderedCodes,
  stripeCodes,
  layoutCodes,
  actionsCodes,
  loadingCodes,
  sizeCodes,
} from "./codes";
import {
  listPropRows,
  listEventRows,
  listSlotRows,
  listItemPropRows,
  listItemMetaPropRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>List 列表</h1>
    <p class="demo-intro">通用列表，承载图文条目。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础">基础</h2>
      <p class="demo-desc">
        通过 <code>dataSource</code> / <code>items</code> 配置；支持
        <code>header</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="带边框">带边框</h2>
      <p class="demo-desc"><code>bordered</code> 展示边框与页脚。</p>
      <DemoBlock :codes="borderedCodes"><Bordered /></DemoBlock>
      <h2 id="斑马纹">斑马纹</h2>
      <p class="demo-desc"><code>stripe</code> 隔行变色（TD）。</p>
      <DemoBlock :codes="stripeCodes"><Stripe /></DemoBlock>
      <h2 id="布局">布局</h2>
      <p class="demo-desc">
        <code>layout</code> / <code>itemLayout</code>：horizontal / vertical。
      </p>
      <DemoBlock :codes="layoutCodes"><Layout /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <p class="demo-desc"><code>size</code>：small / medium / large。</p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="操作">操作与额外内容</h2>
      <p class="demo-desc">
        使用 <code>ListItem</code> / <code>ListItemMeta</code>；支持
        <code>actions</code>、<code>extra</code>
      </p>
      <DemoBlock :codes="actionsCodes"><Actions /></DemoBlock>
      <h2 id="加载更多">加载更多</h2>
      <p class="demo-desc">
        <code>asyncLoading="load-more"</code> 触发 <code>load-more</code> 事件。
      </p>
      <DemoBlock :codes="loadingCodes"><Loading /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="list-api">List API</h2>
      <ApiTable title="List Props" :rows="listPropRows" />
      <ApiTable title="List Events" :rows="listEventRows" />
      <ApiTable title="List Slots" :rows="listSlotRows" />
      <ApiTable title="ListItem Props" :rows="listItemPropRows" />
      <ApiTable title="ListItemMeta Props" :rows="listItemMetaPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>通知、动态流、图文条目</li>
        <li>带头像 / 操作的元信息列表</li>
      </ul>
      <h2 id="别名说明">别名说明</h2>
      <ul>
        <li><code>items</code> ↔ <code>dataSource</code></li>
        <li><code>itemLayout</code>（Ant）→ <code>layout</code></li>
        <li><code>showDivider</code>（Naive）→ <code>split</code></li>
        <li><code>image</code>（TD）↔ <code>avatar</code>（Ant）</li>
        <li>
          <code>asyncLoading</code>（TD）与 <code>loading</code> /
          <code>loadMore</code>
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
.demo-desc {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 14px;
}
</style>
