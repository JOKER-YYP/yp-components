<template>
  <div class="demo-row">
    <YpCard title="always" shadow="always" style="width: 200px"
      >常显阴影</YpCard
    >
    <YpCard title="hover" shadow="hover" style="width: 200px">悬浮阴影</YpCard>
    <YpCard title="never" shadow="never" style="width: 200px">无阴影</YpCard>
  </div>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
</style>
