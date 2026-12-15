<script setup lang="ts">
import { ref } from "vue";
const layout = ref<"horizontal" | "vertical">("horizontal");
const itemLayout = ref<"horizontal" | "vertical">("horizontal");
const firstItemSpan = ref(1);
</script>

<template>
  <div class="desc-demo">
    <div class="desc-demo__row">
      <span class="desc-demo__label">layout：</span>
      <YpRadioGroup v-model="layout" option-type="button" size="sm">
        <YpRadioButton value="horizontal">horizontal</YpRadioButton>
        <YpRadioButton value="vertical">vertical</YpRadioButton>
      </YpRadioGroup>
    </div>
    <div class="desc-demo__row">
      <span class="desc-demo__label">itemLayout：</span>
      <YpRadioGroup v-model="itemLayout" option-type="button" size="sm">
        <YpRadioButton value="horizontal">horizontal</YpRadioButton>
        <YpRadioButton value="vertical">vertical</YpRadioButton>
      </YpRadioGroup>
    </div>
    <div class="desc-demo__row">
      <span class="desc-demo__label">第一个 item 的 span：</span>
      <YpRadioGroup
        v-model="firstItemSpan"
        option-type="button"
        size="sm"
        :disabled="layout === 'vertical'"
      >
        <YpRadioButton :value="1">1</YpRadioButton>
        <YpRadioButton :value="2">2</YpRadioButton>
        <YpRadioButton :value="3">3</YpRadioButton>
      </YpRadioGroup>
      <span v-if="layout === 'vertical'" class="desc-demo__hint">
        当 layout 为 vertical 时，span 设置将失效
      </span>
    </div>
    <YpDescriptions
      title="收货地址"
      bordered
      :layout="layout"
      :item-layout="itemLayout"
      :column="3"
    >
      <YpDescriptionsItem label="姓名" :span="firstItemSpan"
        >张三</YpDescriptionsItem
      >
      <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
      <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
      <YpDescriptionsItem label="地址"
        >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
      >
    </YpDescriptions>
  </div>
</template>
<style scoped>
.desc-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.desc-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.desc-demo__label {
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 14px;
}
.desc-demo__hint {
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 12px;
}
</style>
