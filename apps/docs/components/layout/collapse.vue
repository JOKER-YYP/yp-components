<script setup lang="ts">
import { ref } from 'vue'
import {
  Layout as YpLayout,
  LayoutContent as YpLayoutContent,
  LayoutFooter as YpLayoutFooter,
  LayoutSider as YpLayoutSider,
  Menu as YpMenu,
} from 'yp-plus'

const selectedKeys = ref(['dashboard'])
const collapsed = ref(false)
const items = [
  { key: 'dashboard', label: '仪表盘' },
  { key: 'resource', label: '资源列表' },
  { key: 'root', label: '根目录' },
  { key: 'schedule', label: '调度平台' },
  { key: 'monitor', label: '精准监控' },
  { key: 'message', label: '消息中心' },
  { key: 'profile', label: '个人中心' },
  { key: 'video', label: '视频区' },
  { key: 'edit', label: '资源编辑' },
]
const year = new Date().getFullYear()
</script>

<template>
  <div class="layout-demo layout-demo--app">
    <YpLayout has-sider>
      <YpLayoutSider
        v-model:collapsed="collapsed"
        theme="light"
        bordered
        collapsible
        :width="232"
        :collapsed-width="64"
        class="app-sider"
      >
        <div
          class="app-logo app-logo--sider"
          :class="{ 'is-collapsed': collapsed }"
        >
          <span class="app-logo__mark" aria-hidden="true" />
          <span v-show="!collapsed" class="app-logo__text">YP UI</span>
        </div>
        <YpMenu
          class="app-side-menu"
          mode="vertical"
          :items="items"
          v-model:selected-keys="selectedKeys"
        />
      </YpLayoutSider>
      <YpLayout>
        <YpLayoutContent class="app-content">
          <div class="app-content__panel">Content</div>
        </YpLayoutContent>
        <YpLayoutFooter class="app-footer">
          Copyright @ 2019-{{ year }} YP. All Rights Reserved
        </YpLayoutFooter>
      </YpLayout>
    </YpLayout>
  </div>
</template>
