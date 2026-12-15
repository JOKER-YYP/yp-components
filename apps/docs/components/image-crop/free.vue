<script setup lang="ts">
import { ref } from 'vue'

const src = ref('')
const resultUrl = ref('')

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  if (src.value) URL.revokeObjectURL(src.value)
  src.value = URL.createObjectURL(file)
  resultUrl.value = ''
}

function onConfirm(payload: { blob: Blob }) {
  if (resultUrl.value) URL.revokeObjectURL(resultUrl.value)
  resultUrl.value = URL.createObjectURL(payload.blob)
}
</script>

<template>
  <div class="image-crop-demo">
    <input type="file" accept="image/*" @change="onFileChange" />
    <YpImageCrop
      v-if="src"
      :src="src"
      :aspect="false"
      resizable
      movable
      zoomable
      @confirm="onConfirm"
    />
    <div v-if="resultUrl" class="image-crop-demo__result">
      <p class="demo-note">裁切结果</p>
      <img :src="resultUrl" alt="cropped" />
    </div>
  </div>
</template>
<style scoped>
.image-crop-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.image-crop-demo__result img {
  max-width: 200px;
  border-radius: 6px;
}
</style>
