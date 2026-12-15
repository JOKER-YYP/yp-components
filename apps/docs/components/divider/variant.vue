<template>
  <div class="divider-demo">
    <p>实线 solid（默认）</p>
    <YpDivider />
    <p>虚线 dashed（可用 dashed 或 border-style / variant）</p>
    <YpDivider dashed />
    <p>点线 dotted</p>
    <YpDivider border-style="dotted" />
    <p>双线 double</p>
    <YpDivider border-style="double" />
  </div>
</template>
<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>
