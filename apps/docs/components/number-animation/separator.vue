<script setup lang="ts"></script>

<template>
  <div class="row">
    <div class="cell">
      <div class="label">show-separator</div>
      <YpNumberAnimation
        class="num"
        :from="0"
        :to="112893"
        show-separator
        :duration="1800"
      />
    </div>
    <div class="cell">
      <div class="label">自定义 separator + 前后缀</div>
      <YpNumberAnimation
        class="num"
        :from="0"
        :to="1286500.5"
        :precision="1"
        separator=" "
        prefix="¥ "
        :duration="2000"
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
  min-width: 160px;
}
.label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.num {
  font-size: 28px;
  font-weight: 600;
}
</style>
