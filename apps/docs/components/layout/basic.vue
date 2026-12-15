<template>
  <div class="layout-demo layout-demo--base">
    <!-- 1. 上-中-下 -->
    <div class="layout-demo__item">
      <YpLayout>
        <YpLayoutHeader>Header</YpLayoutHeader>
        <YpLayoutContent>Content</YpLayoutContent>
        <YpLayoutFooter>Footer</YpLayoutFooter>
      </YpLayout>
    </div>
    <!-- 2. Header + Aside + Content + Footer -->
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
    <!-- 3. Header + Content + Aside + Footer -->
    <div class="layout-demo__item">
      <YpLayout>
        <YpLayoutHeader>Header</YpLayoutHeader>
        <YpLayout has-sider>
          <YpLayoutContent>Content</YpLayoutContent>
          <YpLayoutSider :width="120">Aside</YpLayoutSider>
        </YpLayout>
        <YpLayoutFooter>Footer</YpLayoutFooter>
      </YpLayout>
    </div>
    <!-- 4. Aside + Header / Content / Footer -->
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
