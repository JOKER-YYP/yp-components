<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import { basicCodes, extraCodes } from "./codes";
import { modalPropRows, modalEventRows, modalSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Modal 对话框</h1>
    <p class="demo-intro">模态对话框，用于重要信息或操作确认。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="更多配置">更多配置</h2>
      <p class="demo-note">自定义页脚、fullscreen、maskClosable / keyboard。</p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Modal Props" :rows="modalPropRows" />
      <ApiTable title="Modal Events" :rows="modalEventRows" />
      <ApiTable title="Modal Slots" :rows="modalSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="modal-api">Modal API</h2>
      <ApiTable title="Modal Props" :rows="modalPropRows" />
      <ApiTable title="Modal Events" :rows="modalEventRows" />
      <ApiTable title="Modal Slots" :rows="modalSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要用户处理事务又不希望跳转页面</li>
        <li>配合表单收集信息或二次确认</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          显示：<code>open</code> / EP·<code>visible</code> /
          <code>show</code> / <code>v-model</code>
        </li>
        <li>
          遮罩关闭：<code>maskClosable</code> /
          <code>close-on-click-modal</code>
        </li>
        <li>
          Esc：<code>keyboard</code> / <code>close-on-press-escape</code> /
          <code>closeOnEsc</code>
        </li>
        <li>关闭按钮：<code>closable</code> / <code>show-close</code></li>
        <li>
          按钮文案：<code>okText</code>·<code>cancelText</code> /
          <code>confirm-button-text</code> / <code>positive-text</code>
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
