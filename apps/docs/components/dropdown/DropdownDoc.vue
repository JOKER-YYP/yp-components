<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import { basicCodes, extraCodes } from "./codes";
import {
  dropdownPropRows,
  dropdownOptionRows,
  dropdownEventRows,
  dropdownSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Dropdown 下拉菜单</h1>
    <p class="demo-intro">向下弹出的操作菜单。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        默认 <code>trigger="hover"</code>；支持 placement。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="触发与状态">触发与状态</h2>
      <p class="demo-note">click / contextmenu、禁用项、分割线、危险项。</p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Dropdown Props" :rows="dropdownPropRows" />
      <ApiTable title="DropdownMenuOption" :rows="dropdownOptionRows" />
      <ApiTable title="Dropdown Events" :rows="dropdownEventRows" />
      <ApiTable title="Dropdown Slots" :rows="dropdownSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="dropdown-api">Dropdown API</h2>
      <ApiTable title="Dropdown Props" :rows="dropdownPropRows" />
      <ApiTable title="DropdownMenuOption" :rows="dropdownOptionRows" />
      <ApiTable title="Dropdown Events" :rows="dropdownEventRows" />
      <ApiTable title="Dropdown Slots" :rows="dropdownSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>空间不足时收纳多个操作</li>
        <li>配合按钮作为操作入口</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>菜单数据：<code>options</code> / <code>items</code></li>
        <li>
          展开：<code>open</code> / EP·<code>visible</code> / <code>show</code>
        </li>
        <li>
          点击后关闭：<code>hide-on-click</code> /
          <code>hideAfterItemClick</code>
        </li>
        <li>
          选中事件：<code>command</code> / 通用 <code>select</code> /
          <code>click</code>
        </li>
        <li>危险项：Ant·<code>danger</code> / <code>theme</code></li>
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
