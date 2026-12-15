<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import EnterButton from "./enter-button.vue";
import Loading from "./loading.vue";
import Size from "./size.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  enterButtonCodes,
  loadingCodes,
  sizeCodes,
  extraCodes,
} from "./codes";
import { searchPropRows, searchEventRows, searchSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Search 搜索框</h1>
    <p class="demo-intro">带回车与按钮触发的搜索输入。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">回车或点击搜索按钮触发 <code>search</code></p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="搜索按钮">搜索按钮</h2>
      <p class="demo-note">
        <code>enterButton</code>：<code>false</code> 图标按钮，<code>true</code>
        主色按钮，字符串为自定义文案。
      </p>
      <DemoBlock :codes="enterButtonCodes"><EnterButton /></DemoBlock>
      <h2 id="加载中">加载中</h2>
      <DemoBlock :codes="loadingCodes"><Loading /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="禁用圆角状态">禁用 / 圆角 / 状态</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Search Props" :rows="searchPropRows" />
      <ApiTable title="Search Events" :rows="searchEventRows" />
      <ApiTable title="Search Slots" :rows="searchSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="search-api">Search API</h2>
      <ApiTable title="Search Props" :rows="searchPropRows" />
      <ApiTable title="Search Events" :rows="searchEventRows" />
      <ApiTable title="Search Slots" :rows="searchSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>站点顶栏、列表页关键词搜索</li>
        <li>需要明确「搜索」动作（按钮 / 回车）而非仅输入</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>主体：<code>Input.Search</code></li>
        <li>
          EP / Naive / TD：无独立 Search
          时，<code>clearable</code>、<code>size</code>、<code>status</code>、<code>round</code>、<code
            >borderless</code
          >
        </li>
        <li>
          按钮：<code>enterButton</code>（别名 <code>searchButton</code>）
        </li>
        <li>清空：EP·TD·<code>clearable</code> / <code>allowClear</code></li>
        <li>
          搜索事件：<code>onSearch(value, event, &#123; source &#125;)</code>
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
.demo-note {
  margin: 0 0 12px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
</style>
