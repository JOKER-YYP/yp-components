<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Types from "./types.vue";
import Placement from "./placement.vue";
import Extra from "./extra.vue";
import { basicCodes, typesCodes, placementCodes, extraCodes } from "./codes";
import { notificationPropRows, notificationMethodRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Notification 通知提醒框</h1>
    <p class="demo-intro">屏幕角落展示的通知，可含标题与描述。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        命令式唤起；Vue 安装后可用 <code>$notification</code>。无 type
        时为普通白底通知。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="不同类型">不同类型</h2>
      <DemoBlock :codes="typesCodes"><Types /></DemoBlock>
      <h2 id="弹出位置">弹出位置</h2>
      <p class="demo-note">
        通过 <code>placement</code> / <code>position</code> 控制角落位置。
      </p>
      <DemoBlock :codes="placementCodes"><Placement /></DemoBlock>
      <h2 id="更多配置">时长 / plain / 图标 / key / closeAll</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Notification Options" :rows="notificationPropRows" />
      <ApiTable title="Notification 方法" :rows="notificationMethodRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="notification-api">Notification API</h2>
      <ApiTable title="Notification Options" :rows="notificationPropRows" />
      <ApiTable title="Notification 方法" :rows="notificationMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>系统级事件、后台任务结果</li>
        <li>需要比 Message 更多信息层级（标题 + 描述）</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          标题：Ant·EP·<code>message</code>/<code>title</code>；本库
          <code>title</code> / <code>message</code>
        </li>
        <li>详情：<code>description</code> / <code>content</code></li>
        <li>
          类型：Ant·<code>type</code>（error）/ <code>theme</code> → YP
          <code>danger</code>
        </li>
        <li>位置：Ant·TD·<code>placement</code> / <code>position</code></li>
        <li>
          关闭按钮：<code>showClose</code> / <code>closable</code> /
          <code>closeBtn</code>
        </li>
        <li>全局：<code>Notification.config</code> / <code>closeAll</code></li>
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
