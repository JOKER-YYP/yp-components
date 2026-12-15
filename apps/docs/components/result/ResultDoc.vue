<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Custom from "./custom.vue";
import Size from "./size.vue";
import { basicCodes, extraCodes, customCodes, sizeCodes } from "./codes";
import { resultPropRows, resultSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Result 结果</h1>
    <p class="demo-intro">反馈一系列操作的处理结果。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        ：支持 <code>primary</code> / <code>success</code> /
        <code>warning</code> / <code>error</code> / <code>info</code>，可用
        <code>#extra</code> 放置操作按钮。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="操作区">底部操作</h2>
      <p class="demo-note">
        <code>#extra</code> / <code>#footer</code> /
        <code>#action</code>；副标题可用 <code>subTitle</code> /
        <code>description</code>
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="自定义">自定义图标</h2>
      <DemoBlock :codes="customCodes"><Custom /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="result-api">Result API</h2>
      <ApiTable title="Result Props" :rows="resultPropRows" />
      <ApiTable title="Result Slots" :rows="resultSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>提交成功 / 失败反馈页</li>
        <li>权限不足、页面不存在、服务异常等状态页</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          状态：Ant·<code>status</code>；<code>icon</code>（预设）；<code
            >theme</code
          >
        </li>
        <li>
          副标题：<code>subTitle</code>；<code>sub-title</code>；Naive·<code
            >description</code
          >
        </li>
        <li>操作区：Ant·<code>extra</code>；<code>footer</code></li>
        <li>
          自定义图：EP·<code>#icon</code>；<code>image</code> /
          <code>#image</code>
        </li>
        <li>尺寸：<code>size</code></li>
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
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
