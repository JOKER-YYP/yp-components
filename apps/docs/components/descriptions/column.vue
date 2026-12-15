<script setup lang="ts">
import { ref } from "vue";
const column = ref(2);
</script>

<template>
  <div class="desc-demo">
    <YpRadioGroup v-model="column" option-type="button" size="sm">
      <YpRadioButton :value="2">2</YpRadioButton>
      <YpRadioButton :value="3">3</YpRadioButton>
      <YpRadioButton :value="4">4</YpRadioButton>
    </YpRadioGroup>
    <YpDescriptions bordered :column="column">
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
