<script setup lang="ts">
const img =
  "https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg";
</script>

<template>
  <div class="demo-avatar-group">
    <YpAvatarGroup :max="3" size="lg">
      <YpAvatar :src="img" />
      <YpAvatar color="#f56a00" text-color="#fff">甲</YpAvatar>
      <YpAvatar color="#7265e6" text-color="#fff">乙</YpAvatar>
      <YpAvatar color="#ffbf00" text-color="#fff">丙</YpAvatar>
      <YpAvatar color="#00a2ae" text-color="#fff">丁</YpAvatar>
    </YpAvatarGroup>
    <YpAvatarGroup :max-count="2" cascading="left-up" shape="square" :gap="-10">
      <YpAvatar color="#f56a00" text-color="#fff">A</YpAvatar>
      <YpAvatar color="#7265e6" text-color="#fff">B</YpAvatar>
      <YpAvatar color="#00a2ae" text-color="#fff">C</YpAvatar>
    </YpAvatarGroup>
  </div>
</template>
<style scoped>
.demo-avatar-group {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
</style>
