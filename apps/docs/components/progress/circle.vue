<template>
  <div class="row">
    <YpProgress type="circle" :percent="75" />
    <YpProgress type="circle" :percent="100" status="success" />
    <YpProgress type="circle" :percent="70" status="exception" />
    <YpProgress type="dashboard" :percent="80" />
  </div>
</template>
<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
}
</style>
