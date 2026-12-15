<template>
  <YpConfigProvider
    :theme="{
      mode: 'light',
      token: { colorPrimary: '#0d9488', borderRadius: 10 },
      cssVar: true,
    }"
  >
    <div class="demo-row">
      <YpButton theme="primary">Token 主色</YpButton>
      <YpInput placeholder="圆角与主色变量" style="width: 220px" />
    </div>
  </YpConfigProvider>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
