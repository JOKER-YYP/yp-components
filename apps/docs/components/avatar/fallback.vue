<template>
  <div class="demo-avatar-fallback">
    <YpAvatar src="https://example.com/not-exist.jpg">A</YpAvatar>
    <YpAvatar src="https://example.com/not-exist.jpg">ABC</YpAvatar>
    <YpAvatar
      src="https://example.com/not-exist.jpg"
      fallback-src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    />
  </div>
</template>
<style scoped>
.demo-avatar-fallback {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>
