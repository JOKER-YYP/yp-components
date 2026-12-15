<script setup lang="ts">
const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpSpace wrap align="center">
    <YpImage
      :src="src"
      alt="square"
      shape="square"
      :width="100"
      :height="100"
      fit="cover"
    />
    <YpImage
      :src="src"
      alt="round"
      shape="round"
      :width="100"
      :height="100"
      fit="cover"
    />
    <YpImage
      :src="src"
      alt="circle"
      shape="circle"
      :width="100"
      :height="100"
      fit="cover"
    />
  </YpSpace>
</template>
