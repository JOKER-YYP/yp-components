<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Shadow from "./shadow.vue";
import Footer from "./footer.vue";
import Loading from "./loading.vue";
import Cover from "./cover.vue";
import Segmented from "./segmented.vue";
import Size from "./size.vue";
import {
  basicCodes,
  coverCodes,
  extraCodes,
  footerCodes,
  loadingCodes,
  segmentedCodes,
  shadowCodes,
  sizeCodes,
} from "./codes";
import { cardEventRows, cardPropRows, cardSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Card 卡片</h1>
    <p class="demo-intro">通用卡片容器。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="额外区域">悬浮与额外区</h2>
      <p class="demo-note">
        <code>hoverable</code> / <code>hoverShadow</code>；标题右侧用
        <code>#extra</code> / <code>#header-extra</code>
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="阴影">阴影</h2>
      <p class="demo-note">
        <code>shadow</code>：<code>always</code> / <code>hover</code> /
        <code>never</code>；<code>shadow</code> 布尔值亦可。
      </p>
      <DemoBlock :codes="shadowCodes"><Shadow /></DemoBlock>
      <h2 id="页脚">页脚</h2>
      <DemoBlock :codes="footerCodes"><Footer /></DemoBlock>
      <h2 id="加载">加载骨架</h2>
      <p class="demo-note"><code>loading</code></p>
      <DemoBlock :codes="loadingCodes"><Loading /></DemoBlock>
      <h2 id="封面操作">封面与操作</h2>
      <p class="demo-note">
        <code>#cover</code> + <code>#actions</code>；可用
        <code>subtitle</code> / <code>description</code>
      </p>
      <DemoBlock :codes="coverCodes"><Cover /></DemoBlock>
      <h2 id="分段关闭">分段与可关闭</h2>
      <p class="demo-note">
        <code>segmented</code>、<code>closable</code>；<code
          >header-bordered</code
        >
      </p>
      <DemoBlock :codes="segmentedCodes"><Segmented /></DemoBlock>
      <h2 id="尺寸">尺寸与内嵌</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="card-api">Card API</h2>
      <ApiTable title="Card Props" :rows="cardPropRows" />
      <ApiTable title="Card Slots" :rows="cardSlotRows" />
      <ApiTable title="Card Events" :rows="cardEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>信息分组、仪表盘子卡片</li>
        <li>图文封面、底部操作入口</li>
        <li>需要加载占位或可关闭的内容块</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          标题：Ant·TD·<code>title</code>；<code>header</code> /
          <code>#header</code>
        </li>
        <li>
          额外区：<code>extra</code>；<code>header-extra</code>；顶栏
          <code>actions</code>
        </li>
        <li>
          阴影：<code>shadow</code>；<code>shadow</code> /
          <code>hoverShadow</code>；Ant·<code>hoverable</code>
        </li>
        <li>
          内容样式：EP·Ant·<code>bodyStyle</code>；<code>contentStyle</code>
        </li>
        <li>内嵌：<code>type="inner"</code>；<code>embedded</code></li>
        <li>
          分段：<code>segmented</code>；头部线：<code>headerBordered</code>
        </li>
        <li>
          未对齐：<code>tabList</code> / <code>Card.Grid</code>、TD poster
          主题（可后续扩展）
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
</style>
