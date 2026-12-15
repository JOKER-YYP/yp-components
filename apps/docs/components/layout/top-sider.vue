<template>
  <div class="layout-demo layout-demo--base">
    <div class="layout-demo__item">
      <YpLayout>
        <YpLayoutHeader>Header</YpLayoutHeader>
        <YpLayout has-sider>
          <YpLayoutSider :width="120">Aside</YpLayoutSider>
          <YpLayoutContent>Content</YpLayoutContent>
        </YpLayout>
        <YpLayoutFooter>Footer</YpLayoutFooter>
      </YpLayout>
    </div>
  </div>
</template>
<script setup lang="ts">
import {
  Layout as YpLayout,
  LayoutContent as YpLayoutContent,
  LayoutFooter as YpLayoutFooter,
  LayoutHeader as YpLayoutHeader,
  LayoutSider as YpLayoutSider,
} from "yp-plus";
</script>
