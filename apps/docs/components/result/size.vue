<template>
  <div class="row">
    <YpResult
      status="info"
      size="sm"
      title="小尺寸"
      description="size=sm / small"
    />
    <YpResult
      status="info"
      size="md"
      title="中尺寸"
      description="size=md / medium"
    />
    <YpResult
      status="info"
      size="lg"
      title="大尺寸"
      description="size=lg / large / huge"
    />
  </div>
</template>
<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}
</style>
