<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Nested from "./nested.vue";
import Quote from "./quote.vue";
import { basicCodes, extraCodes, nestedCodes, quoteCodes } from "./codes";
import { commentPropRows, commentSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Comment 评论</h1>
    <p class="demo-intro">对网站内容的反馈、评价和讨论。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">基本评论：作者、头像、时间与正文。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="操作栏">操作栏</h2>
      <p class="demo-desc">
        通过 <code>#actions</code> 放置点赞、回复等操作（ Demo
        组合方式，组件不内建点赞状态）。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="嵌套评论">嵌套评论</h2>
      <p class="demo-desc">
        传入 <code>content</code> 后，默认插槽作为嵌套回复（
        <code>children</code>）；也可用 <code>#nested</code> 显式指定。
      </p>
      <DemoBlock :codes="nestedCodes"><Nested /></DemoBlock>
      <h2 id="引用与回复">引用与回复区</h2>
      <p class="demo-desc">
        支持 <code>quote</code> 引用，以及楼中楼
        <code>replyTo</code>（展示为「作者B › 作者A」灰底卡片）。发送的回复进入
        <code>#nested</code>，输入框在最下方。
      </p>
      <DemoBlock :codes="quoteCodes"><Quote /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="comment-api">Comment API</h2>
      <ApiTable title="Comment Props" :rows="commentPropRows" />
      <ApiTable title="Comment Slots" :rows="commentSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>文章、商品、工单等场景的评价与讨论</li>
        <li>需要嵌套回复、引用原文时</li>
      </ul>
      <h2 id="组合建议">组合建议</h2>
      <ul>
        <li>点赞 / 点踩：放在 <code>#actions</code>，业务侧维护状态</li>
        <li>
          回复编辑器：放在 <code>#reply</code> 或嵌套区下方，配合 Input /
          Mentions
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
  font-size: 14px;
  color: var(--yp-color-text-secondary, #5c6778);
  line-height: 1.6;
}
.demo-desc code {
  font-size: 13px;
}
</style>
