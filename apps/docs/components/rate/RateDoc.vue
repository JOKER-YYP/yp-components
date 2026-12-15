<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Size from "./size.vue";
import Extra from "./extra.vue";
import Text from "./text.vue";
import Color from "./color.vue";
import {
  basicCodes,
  sizeCodes,
  halfCodes,
  textCodes,
  colorCodes,
} from "./codes";
import { ratePropRows, rateEventRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Rate 评分</h1>
    <p class="demo-intro">星级评分； 常用。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <p class="demo-note">
        三种尺寸：large / middle（默认）/ small，亦可使用 lg / md / sm。
      </p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="半选与清空">半选与清空</h2>
      <DemoBlock :codes="halfCodes"><Extra /></DemoBlock>
      <h2 id="辅助文案">辅助文案</h2>
      <DemoBlock :codes="textCodes"><Text /></DemoBlock>
      <h2 id="颜色与自定义字符">颜色与自定义字符</h2>
      <DemoBlock :codes="colorCodes"><Color /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Rate Props" :rows="ratePropRows" />
      <ApiTable title="Rate Events" :rows="rateEventRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="rate-api">Rate 评分 API</h2>
      <ApiTable title="Rate Props" :rows="ratePropRows" />
      <ApiTable title="Rate Events" :rows="rateEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要对内容做等级评价</li>
        <li>需要半星、文案提示或分级颜色</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>总数：<code>max</code> / Ant·Naive·<code>count</code></li>
        <li>
          清空：EP·Naive·<code>clearable</code> /
          <code>allowClear</code>（再次点击同值清零）
        </li>
        <li>只读：<code>readonly</code> / 各库 <code>disabled</code></li>
        <li>颜色：<code>colors</code> + 阈值 / TD·<code>color</code></li>
        <li>
          字符：<code>character</code> / <code>icon</code> / 插槽
          <code>character</code>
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
