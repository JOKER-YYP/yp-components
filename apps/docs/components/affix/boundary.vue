<template>
  <div class="affix-boundary">
    <YpAffix target=".affix-boundary" :offset="16">
      <YpButton type="primary">限制在容器内（EP target）</YpButton>
    </YpAffix>
  </div>
</template>
<style scoped>
.affix-boundary {
  height: 280px;
  padding: 16px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 12%, #fff);
  text-align: center;
}
</style>
