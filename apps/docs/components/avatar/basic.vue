<template>
  <div class="demo-avatar-basic">
    <div class="row">
      <YpAvatar :size="64">YP</YpAvatar> <YpAvatar size="lg">YP</YpAvatar>
      <YpAvatar>YP</YpAvatar> <YpAvatar size="sm">YP</YpAvatar>
    </div>
    <div class="row">
      <YpAvatar shape="square" :size="64">YP</YpAvatar>
      <YpAvatar shape="square" size="lg">YP</YpAvatar>
      <YpAvatar shape="square">YP</YpAvatar>
      <YpAvatar shape="square" size="sm">YP</YpAvatar>
    </div>
  </div>
</template>
<style scoped>
.demo-avatar-basic {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>
