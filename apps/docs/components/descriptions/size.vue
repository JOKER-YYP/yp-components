<script setup lang="ts">
import { ref } from "vue";
const size = ref<"small" | "medium" | "large">("medium");
</script>

<template>
  <div class="desc-demo">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <YpDescriptions title="收货地址" bordered :size="size" :column="3">
      <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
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
</style>
