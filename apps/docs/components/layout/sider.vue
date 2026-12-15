<template>
  <div class="layout-demo layout-demo--base">
    <div class="layout-demo__item">
      <YpLayout has-sider>
        <YpLayoutSider :width="120">Aside</YpLayoutSider>
        <YpLayout>
          <YpLayoutHeader>Header</YpLayoutHeader>
          <YpLayoutContent>Content</YpLayoutContent>
          <YpLayoutFooter>Footer</YpLayoutFooter>
        </YpLayout>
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
