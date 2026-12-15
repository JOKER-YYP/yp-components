<script setup lang="ts">
import { ref } from "vue";
const bordered = ref(false);
const colon = ref(false);
const size = ref<"small" | "medium" | "large">("medium");
const layout = ref<"horizontal" | "vertical">("horizontal");
const itemLayout = ref<"horizontal" | "vertical">("horizontal");
const sizeOptions = [
  { label: "small", value: "small" },
  { label: "medium", value: "medium" },
  { label: "large", value: "large" },
];
const layoutOptions = [
  { label: "horizontal", value: "horizontal" },
  { label: "vertical", value: "vertical" },
];
</script>

<template>
  <div class="desc-config">
    <div class="desc-config__preview">
      <YpDescriptions
        title="收货地址"
        :bordered="bordered"
        :colon="colon"
        :size="size"
        :layout="layout"
        :item-layout="itemLayout"
        :column="2"
      >
        <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
        <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
        <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
        <YpDescriptionsItem label="地址"
          >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
        >
      </YpDescriptions>
    </div>
    <aside class="desc-config__panel">
      <div class="desc-config__panel-title">配置</div>
      <div class="desc-config__item">
        <span class="desc-config__key">bordered</span>
        <YpSwitch v-model="bordered" />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">colon</span> <YpSwitch v-model="colon" />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">size</span>
        <YpSelect
          v-model="size"
          :options="sizeOptions"
          size="small"
          style="width: 140px"
        />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">layout</span>
        <YpSelect
          v-model="layout"
          :options="layoutOptions"
          size="small"
          style="width: 140px"
        />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">itemLayout</span>
        <YpSelect
          v-model="itemLayout"
          :options="layoutOptions"
          size="small"
          style="width: 140px"
        />
      </div>
    </aside>
  </div>
</template>
<style scoped>
.desc-config {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 16px;
  align-items: start;
}
.desc-config__preview {
  min-width: 0;
  padding: 4px 8px 4px 0;
}
.desc-config__panel {
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 6px;
  padding: 12px 14px;
  background: var(--yp-color-bg-container, #fff);
}
.desc-config__panel-title {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 12px;
  color: var(--yp-color-text, rgba(0, 0, 0, 0.9));
}
.desc-config__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 32px;
  margin-bottom: 10px;
}
.desc-config__item:last-child {
  margin-bottom: 0;
}
.desc-config__key {
  flex-shrink: 0;
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 13px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
@media (max-width: 768px) {
  .desc-config {
    grid-template-columns: 1fr;
  }
}
</style>
