<template>
  <div class="demo-row">
    <YpEmpty description="default" />
    <YpEmpty image="simple" description="simple" />
    <YpEmpty :image-size="64" description="imageSize=64" />
    <YpEmpty :image="false" description="无插图" />
  </div>
</template>
<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}
</style>
