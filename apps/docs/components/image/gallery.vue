<script setup lang="ts">
const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpSpace wrap>
    <YpImage
      :src="src"
      alt="gallery"
      gallery
      :width="160"
      :height="120"
      fit="cover"
      overlay-content="图集"
    />
    <YpImage
      :src="src"
      alt="hover overlay"
      :width="160"
      :height="120"
      fit="cover"
      overlay-trigger="hover"
      overlay-content="查看详情"
    />
  </YpSpace>
</template>
