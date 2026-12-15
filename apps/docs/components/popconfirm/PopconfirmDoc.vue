<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import { basicCodes, extraCodes } from "./codes";
import {
  popconfirmPropRows,
  popconfirmEventRows,
  popconfirmSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Popconfirm 气泡确认框</h1>
    <p class="demo-intro">点击元素弹出确认框，用于二次确认。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note"><code>title</code> / <code>content</code> 别名。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="描述与主题">描述与主题</h2>
      <p class="demo-note">
        <code>description</code>、按钮文案别名、<code>theme</code>、<code
          >showCancel</code
        >
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Popconfirm Props" :rows="popconfirmPropRows" />
      <ApiTable title="Popconfirm Events" :rows="popconfirmEventRows" />
      <ApiTable title="Popconfirm Slots" :rows="popconfirmSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="popconfirm-api">Popconfirm API</h2>
      <ApiTable title="Popconfirm Props" :rows="popconfirmPropRows" />
      <ApiTable title="Popconfirm Events" :rows="popconfirmEventRows" />
      <ApiTable title="Popconfirm Slots" :rows="popconfirmSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>删除、提交等不可逆操作前确认</li>
        <li>替代全屏 Modal 的轻量确认</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          文案：Ant·<code>title</code> / <code>content</code>；<code
            >description</code
          >
        </li>
        <li>
          确认按钮：<code>okText</code> / <code>confirm-button-text</code> /
          <code>positive-text</code>
        </li>
        <li>
          取消按钮：<code>cancelText</code> / <code>cancel-button-text</code> /
          <code>negative-text</code>
        </li>
        <li>
          展开：<code>open</code> / EP·<code>visible</code> / <code>show</code>
        </li>
        <li>主题：<code>theme</code>（default / warning / danger）</li>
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
