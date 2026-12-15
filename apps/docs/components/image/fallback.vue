<script setup lang="ts">
const bad = "https://cdn.example.com/not-found.png";
const fallback = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpSpace wrap>
    <YpImage
      :src="bad"
      :fallback="fallback"
      alt="fallback"
      :width="160"
      :height="120"
      fit="cover"
    />
    <YpImage :src="bad" alt="error slot" :width="160" :height="120" fit="cover">
      <template #error>图片加载失败</template>
    </YpImage>
  </YpSpace>
</template>
