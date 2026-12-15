<script setup lang="ts">
const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpImage
    :src="src"
    alt="lazy"
    lazy
    :width="240"
    :height="160"
    fit="cover"
    placeholder="懒加载中…"
  />
</template>
