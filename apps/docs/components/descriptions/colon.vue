<script setup lang="ts">
import { ref } from "vue";
const colon = ref(true);
</script>

<template>
  <div class="desc-demo">
    <YpCheckbox v-model="colon">显示冒号</YpCheckbox>
    <YpDescriptions title="收货地址" :colon="colon" :column="3">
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
