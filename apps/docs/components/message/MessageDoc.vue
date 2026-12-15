<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Closable from "./closable.vue";
import Duration from "./duration.vue";
import Placement from "./placement.vue";
import Variant from "./variant.vue";
import IconDemo from "./icon.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  closableCodes,
  durationCodes,
  placementCodes,
  variantCodes,
  iconCodes,
  extraCodes,
} from "./codes";
import { messagePropRows, messageMethodRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Message 全局提示</h1>
    <p class="demo-intro">全局轻量反馈，常用于操作结果。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">不同类型</h2>
      <p class="demo-note">
        通过 <code>Message.xxx</code> 命令式唤起；Vue 安装后可用
        <code>$message</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="可关闭">可关闭与常驻</h2>
      <p class="demo-note">
        <code>showClose</code> / <code>closable</code>；<code>duration=0</code>
        不自动关闭。
      </p>
      <DemoBlock :codes="closableCodes"><Closable /></DemoBlock>
      <h2 id="时长与加载">自定义时长与 Loading</h2>
      <DemoBlock :codes="durationCodes"><Duration /></DemoBlock>
      <h2 id="弹出位置">弹出位置</h2>
      <p class="demo-note">通过 <code>placement</code> 控制出现位置。</p>
      <DemoBlock :codes="placementCodes"><Placement /></DemoBlock>
      <h2 id="外观样式">外观样式</h2>
      <p class="demo-note">
        默认 <code>filled</code> 浅色底；原白底描边可通过 <code>plain</code> /
        <code>variant="plain"</code> 开启，也可
        <code>Message.config({ variant: 'plain' })</code> 全局设置。
      </p>
      <DemoBlock :codes="variantCodes"><Variant /></DemoBlock>
      <h2 id="图标">图标</h2>
      <p class="demo-note">
        默认使用类型 SVG；可通过 <code>icon</code> 传入 string / 组件 / 节点，或
        <code>icon={false}</code> 隐藏。
      </p>
      <DemoBlock :codes="iconCodes"><IconDemo /></DemoBlock>
      <h2 id="更新与全局">同 key 更新 / maxCount / closeAll</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Message Options" :rows="messagePropRows" />
      <ApiTable title="Message 方法" :rows="messageMethodRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="message-api">Message API</h2>
      <ApiTable title="Message Options" :rows="messagePropRows" />
      <ApiTable title="Message 方法" :rows="messageMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>异步操作后的轻量反馈</li>
        <li>不宜打断用户当前任务流</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>内容：Ant·TD·<code>content</code> / <code>message</code></li>
        <li>
          类型：Ant·<code>type</code>（error）/ <code>theme</code> / YP 渲染用
          <code>danger</code>
        </li>
        <li>
          关闭按钮：<code>showClose</code> / <code>closable</code> /
          <code>closeBtn</code>
        </li>
        <li>时长：本库统一毫秒（EP/TD/Naive）；文档为秒</li>
        <li>
          悬停暂停：<code>pauseOnHover</code> / <code>keepAliveOnHover</code>
        </li>
        <li>
          全局：<code>Message.config</code> / <code>closeAll</code>（ destroy /
          EP closeAll）
        </li>
        <li>
          外观：默认 filled；<code>plain</code> /
          <code>variant="plain"</code> 白底描边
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
  margin: 0.5rem 0 1rem;
  color: var(--vp-c-text-2, #666);
  font-size: 14px;
}
</style>
