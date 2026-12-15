<script setup lang="ts"></script>

<template>
  <div class="row">
    <div class="cell">
      <div class="label">基础</div>
      <YpNumberAnimation class="num" :from="0" :to="1680" />
    </div>
    <div class="cell">
      <div class="label">小数精度</div>
      <YpNumberAnimation
        class="num"
        :from="0"
        :to="98.76"
        :precision="2"
        :duration="1600"
      />
    </div>
  </div>
</template>
<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
.cell {
  min-width: 120px;
}
.label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.num {
  font-size: 28px;
  font-weight: 600;
  color: var(--yp-color-text, #141a22);
}
</style>
