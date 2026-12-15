<script setup lang="ts">
import { ref } from 'vue'
import {
  MENU_ICON_DASHBOARD,
  MENU_ICON_SETTING,
  MENU_ICON_TEAM,
} from 'yp-shared'

const collapsed = ref(true)
const value = ref('dash')
/** 折叠态不要预展开，否则 popup 会被裁切 */
const expanded = ref<string[]>([])
const items = [
  { key: 'dash', label: '仪表盘', icon: MENU_ICON_DASHBOARD },
  {
    key: 'team',
    label: '团队',
    icon: MENU_ICON_TEAM,
    children: [
      { key: 'members', label: '成员' },
      { key: 'roles', label: '角色' },
    ],
  },
  { key: 'settings', label: '设置', icon: MENU_ICON_SETTING },
]
</script>

<template>
  <div class="demo-collapse">
    <YpButton size="sm" variant="outline" @click="collapsed = !collapsed">
      {{ collapsed ? '展开' : '收起' }}
    </YpButton>
    <div class="demo-collapse__frame" :class="{ 'is-collapsed': collapsed }">
      <YpMenu
        v-model="value"
        v-model:expanded="expanded"
        :collapsed="collapsed"
        :width="['232px', '64px']"
        expand-type="normal"
        :items="items"
      >
        <template #logo>
          <strong class="demo-brand">
            <span class="demo-brand__mark">YP</span>
            <span class="demo-brand__name"> Design</span>
          </strong>
        </template>
      </YpMenu>
    </div>
  </div>
</template>
<style scoped>
.demo-collapse {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.demo-collapse__frame {
  width: 232px;
  height: 360px;
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
  transition: width 0.28s cubic-bezier(0.38, 0, 0.24, 1);
}
.demo-collapse__frame.is-collapsed {
  width: 64px;
  /* 折叠浮层需要露出到侧栏外 */
  overflow: visible;
}
.demo-brand {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  font-size: 16px;
  line-height: 24px;
}
.demo-brand__mark {
  flex-shrink: 0;
}
.demo-brand__name {
  display: inline-block;
  max-width: 6em;
  overflow: hidden;
  white-space: nowrap;
  opacity: 1;
  transition:
    max-width 0.28s cubic-bezier(0.38, 0, 0.24, 1),
    opacity 0.18s ease;
}
.demo-collapse__frame.is-collapsed .demo-brand__name {
  max-width: 0;
  opacity: 0;
}
</style>
