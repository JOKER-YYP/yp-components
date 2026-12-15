<script setup lang="ts">
const img =
  "https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg";
</script>

<template>
  <div class="demo-avatar-types">
    <YpAvatar color="#87d068" text-color="#fff">
      <template #icon> <span aria-hidden="true">👤</span> </template>
    </YpAvatar>
    <YpAvatar>U</YpAvatar> <YpAvatar :size="40">USER</YpAvatar>
    <YpAvatar :src="img" alt="Ant" />
    <YpAvatar :image="img" alt="TD image 别名" />
    <YpAvatar color="#f56a00" text-color="#fff">U</YpAvatar>
    <YpAvatar bordered :src="img" />
  </div>
</template>
<style scoped>
.demo-avatar-types {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>
