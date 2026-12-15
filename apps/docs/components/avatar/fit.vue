<script setup lang="ts">
const fits = ["fill", "contain", "cover", "none", "scale-down"] as const;
const url =
  "https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg";
</script>

<template>
  <div class="demo-avatar-fit">
    <div v-for="f in fits" :key="f" class="block">
      <span class="title">{{ f }}</span>
      <YpAvatar shape="square" :size="100" :fit="f" :src="url" />
    </div>
  </div>
</template>
<style scoped>
.demo-avatar-fit {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  text-align: center;
}
.block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.title {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
