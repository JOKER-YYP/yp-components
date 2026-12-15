<script setup lang="ts">
const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpSpace wrap>
    <YpImage :src="src" alt="fill" fit="fill" :width="120" :height="120" />
    <YpImage
      :src="src"
      alt="contain"
      fit="contain"
      :width="120"
      :height="120"
    />
    <YpImage :src="src" alt="cover" fit="cover" :width="120" :height="120" />
    <YpImage :src="src" alt="none" fit="none" :width="120" :height="120" />
    <YpImage
      :src="src"
      alt="scale-down"
      fit="scale-down"
      :width="120"
      :height="120"
    />
  </YpSpace>
</template>
