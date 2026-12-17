<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import MenuDemo from './menu.vue'
import { basicCodes, menuCodes } from './codes'
import {
  conversationsPropRows,
  conversationsEventRows,
  conversationsMenuOptionRows,
  conversationsSlotRows,
} from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>Conversations 会话列表</h1>
    <p class="demo-intro">
      DeepSeek 风格侧栏；更多菜单可通过 menuOptions 选择内置项、追加自定义项与图标。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="自定义菜单">自定义菜单</h2>
      <DemoBlock :codes="menuCodes"><MenuDemo /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <ApiTable title="Props" :rows="conversationsPropRows" />
      <ApiTable title="menuOptions 项" :rows="conversationsMenuOptionRows" />
      <ApiTable title="Events" :rows="conversationsEventRows" />
      <ApiTable title="Slots" :rows="conversationsSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <ul>
        <li>
          默认菜单五项；用
          <code>createConversationMenuOptions(['rename', 'delete'])</code>
          裁剪，或混入
          <code>{ key, label, icon }</code>
        </li>
        <li>
          <code>icon</code>
          可为内置名、SVG 字符串，或
          <code>false</code>
          隐藏；也可用
          <code>#menu-icon</code>
          /
          <code>#menu-item</code>
          插槽
        </li>
        <li>
          自定义动作统一走
          <code>@menu</code>
          ；内置 delete 仍会触发
          <code>@remove</code>
        </li>
        <li>
          <code>menuOptions: []</code>
          隐藏更多按钮；也可传函数
          <code>(item) =&gt; options</code>
        </li>
      </ul>
    </div>
  </div>
</template>
