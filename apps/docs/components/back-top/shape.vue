<template>
  <div class="demo-back-top-shape">
    <YpBackTop :show="true" :offset="[0, 0]" :to="false" />
    <YpBackTop
      :show="true"
      shape="square"
      theme="primary"
      :offset="[0, 0]"
      :to="false"
    />
    <YpBackTop
      :show="true"
      theme="dark"
      size="sm"
      :offset="[0, 0]"
      :to="false"
    />
  </div>
</template>
<style scoped>
.demo-back-top-shape {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  min-height: 48px;
}
.demo-back-top-shape :deep(.yp-back-top) {
  position: relative !important;
  right: auto !important;
  bottom: auto !important;
  display: inline-flex !important;
}
</style>
