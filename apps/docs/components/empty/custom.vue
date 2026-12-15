<template>
  <div class="demo-row">
    <YpEmpty
      :image="customImage"
      :image-size="80"
      description="自定义图片（image URL）"
    />
    <YpEmpty description="自定义图标（#image 插槽）">
      <template #image>
        <span class="custom-icon" aria-hidden="true">📭</span>
      </template>
    </YpEmpty>
    <YpEmpty description="自定义 SVG（#icon 插槽）">
      <template #icon>
        <svg class="custom-svg" viewBox="0 0 48 48" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="#E8F3FF"
            stroke="#0052D9"
            stroke-width="2"
          />
          <path
            d="M16 24h16M24 16v16"
            stroke="#0052D9"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </svg>
      </template>
    </YpEmpty>
  </div>
</template>
<script setup lang="ts">
/** 内联 SVG data URI，避免依赖外网图片 */ const customImage =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80" fill="none"> <rect x="20" y="18" width="80" height="48" rx="8" fill="#F2F3FF" stroke="#0052D9" stroke-width="2"/> <circle cx="44" cy="38" r="8" fill="#D9E1FF"/> <path d="M20 54 L48 40 L70 52 L100 30" stroke="#0052D9" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/> </svg>`
  );
</script>
<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}
.custom-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  font-size: 40px;
  line-height: 1;
}
.custom-svg {
  width: 64px;
  height: 64px;
  display: block;
}
</style>
