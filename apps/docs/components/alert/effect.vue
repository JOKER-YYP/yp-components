<template>
  <div class="demo-col">
    <YpAlert
      type="success"
      title="light / filled（默认）"
      description="浅色底"
    />
    <YpAlert
      type="info"
      title="outlined"
      description="描边为主"
      variant="outlined"
    />
    <YpAlert
      type="warning"
      title="dark effect"
      description="实色底（EP effect=dark）"
      effect="dark"
    />
    <YpAlert
      type="danger"
      title="dark + 可关闭"
      effect="dark"
      closable
      close-text="Got it"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
