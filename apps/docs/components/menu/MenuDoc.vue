<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Collapsed from "./collapsed.vue";
import Theme from "./theme.vue";
import { basicCodes, extraCodes, collapsedCodes, themeCodes } from "./codes";
import { menuPropRows, menuEventRows, menuItemPropRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Menu 导航菜单</h1>
    <p class="demo-intro">为页面和功能提供导航。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">侧边导航</h2>
      <p class="demo-note">
        侧栏：<code>width</code>、<code>#logo</code> /
        <code>#operations</code>、<code>v-model</code> /
        <code>expanded</code>、<code>expandMutex</code>；多级平铺展开。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="水平">顶部导航（HeadMenu）</h2>
      <p class="demo-note">
        <code>mode="horizontal"</code> + <code>expand-type="popup"</code>；支持
        light/dark 与 logo、operations。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="折叠">分组收起</h2>
      <p class="demo-note">
        <code>collapsed</code>；折叠宽度取
        <code>width[1]</code>；折叠时子菜单自动 <code>popup</code>（行为）。
      </p>
      <DemoBlock :codes="collapsedCodes"><Collapsed /></DemoBlock>
      <h2 id="暗色">暗色 / 手风琴 / 分组</h2>
      <p class="demo-note">
        <code>theme="dark"</code>；<code>expandMutex</code>；
        <code>type: 'group' | 'divider'</code>
      </p>
      <DemoBlock :codes="themeCodes"><Theme /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="menu-api">Menu API</h2>
      <ApiTable title="Menu Props" :rows="menuPropRows" />
      <ApiTable title="MenuItem" :rows="menuItemPropRows" />
      <ApiTable title="Menu Events" :rows="menuEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>侧边栏导航（inline / vertical + collapsed）</li>
        <li>顶栏水平菜单（horizontal + hover 子菜单）</li>
        <li>暗色侧栏与 Layout Sider 搭配</li>
      </ul>
      <h2 id="对照">别名对照</h2>
      <ul>
        <li>
          结构：侧栏 Menu + 顶栏 HeadMenu（本库用 <code>mode</code> 区分）
        </li>
        <li>
          宽度：<code>width</code> / <code>[展开,折叠]</code>；<code
            >collapsedWidth</code
          >
        </li>
        <li>展开方式：<code>expandType</code> normal|popup；折叠强制 popup</li>
        <li>
          手风琴：<code>expandMutex</code>；<code>uniqueOpened</code>；<code
            >accordion</code
          >
        </li>
        <li>
          选中/展开：<code>value</code>·<code>expanded</code>；<code>selectedKeys</code>·<code
            >openKeys</code
          >
        </li>
        <li>插槽：<code>logo</code>·<code>operations</code></li>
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
  color: var(--vp-c-text-2);
  font-size: 14px;
}
</style>
