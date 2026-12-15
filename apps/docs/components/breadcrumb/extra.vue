<script setup lang="ts">
import { MENU_ICON_HOME, MENU_ICON_LIST } from 'yp-shared'
const SEP_CHEVRON = `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const withIcon = [ { title: '首页', href: '/', icon: MENU_ICON_HOME }, { title: '列表', href: '/list', icon: MENU_ICON_LIST }, { title: '当前页' },
]
const longItems = [ { title: '首页', href: '/' }, { title: '页面2面包屑文案超长时悬浮显示文案全部信息', href: '/long', }, { title: '面包屑中文案过长时可缩略显示，鼠标hover时显示全部', maxWidth: 160, },
]
</script>

<template>
  <div class="demo-bc">
    <YpBreadcrumb
      :items="[{ title: '一级' }, { title: '二级' }, { title: '当前页' }]"
      separator=">"
    />
    <YpBreadcrumb :items="withIcon" :separator-icon="SEP_CHEVRON" />
    <YpBreadcrumb :items="longItems" max-item-width="150" />
  </div>
</template>
<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
