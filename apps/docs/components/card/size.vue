<template>
  <div class="demo-row">
    <YpCard title="Small" size="small" style="width: 200px">小尺寸</YpCard>
    <YpCard title="Medium" size="medium" style="width: 200px">默认</YpCard>
    <YpCard title="Large" size="large" style="width: 200px">大尺寸</YpCard>
    <YpCard title="Inner" type="inner" style="width: 200px">Ant inner</YpCard>
  </div>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
</style>
