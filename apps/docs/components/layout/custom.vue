<script setup lang="ts">
import { ref } from "vue";
import {
  Layout as YpLayout,
  LayoutContent as YpLayoutContent,
  LayoutHeader as YpLayoutHeader,
  Menu as YpMenu,
} from "yp-plus";
const selectedKeys = ref(["selected"]);
const items = [
  { key: "selected", label: "已选内容" },
  { key: "menu1", label: "菜单内容一" },
  { key: "menu2", label: "菜单内容二" },
  { key: "menu3", label: "菜单内容三", disabled: true },
];
</script>

<template>
  <div class="layout-demo layout-demo--app">
    <YpLayout>
      <YpLayoutHeader height="64px" class="app-header">
        <div class="app-header__bar">
          <div class="app-logo">
            <span class="app-logo__mark" aria-hidden="true" />
            <span class="app-logo__text">YP UI</span>
          </div>
          <YpMenu
            class="app-head-menu"
            mode="horizontal"
            :items="items"
            v-model:selected-keys="selectedKeys"
          />
          <div class="app-ops" aria-label="操作">
            <button
              type="button"
              class="app-ops__btn"
              title="搜索"
              aria-label="搜索"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16.2 16.2L20 20" stroke-linecap="round" />
              </svg>
            </button>
            <button
              type="button"
              class="app-ops__btn"
              title="通知"
              aria-label="通知"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  d="M6 17h12l-1.2-2.2a6.4 6.4 0 0 1-1-3.3V9.5a3.8 3.8 0 1 0-7.6 0v2a6.4 6.4 0 0 1-1 3.3L6 17z"
                  stroke-linejoin="round"
                />
                <path d="M10 17a2 2 0 0 0 4 0" stroke-linecap="round" />
              </svg>
            </button>
            <button
              type="button"
              class="app-ops__btn"
              title="首页"
              aria-label="首页"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  d="M4 11.5L12 5l8 6.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path d="M7 10.5V19h10v-8.5" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </YpLayoutHeader>
      <YpLayoutContent class="app-content">
        <div class="app-content__panel">Content</div>
      </YpLayoutContent>
    </YpLayout>
  </div>
</template>
