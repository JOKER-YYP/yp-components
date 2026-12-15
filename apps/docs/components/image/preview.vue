<script setup lang="ts">
const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
const list = [
  "https://tdesign.gtimg.com/demo/demo-image-1.png",
  "https://tdesign.gtimg.com/demo/demo-image-2.png",
  "https://tdesign.gtimg.com/demo/demo-image-3.png",
];
</script>

<template>
  <YpSpace wrap>
    <YpImage
      :src="src"
      alt="单图预览"
      preview
      :width="160"
      :height="120"
      fit="cover"
    />
    <YpImage
      :src="list[0]"
      alt="图集预览"
      preview
      :preview-src-list="list"
      :width="160"
      :height="120"
      fit="cover"
      gallery
    />
  </YpSpace>
</template>
