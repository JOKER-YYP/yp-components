import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { ImageCrop } from 'yp-plus'

const src = ref('')
const resultUrl = ref('')
function onFileChange(e: Event) { const file = (e.target as HTMLInputElement).files?.[0] if (!file) return
if (src.value) URL.revokeObjectURL(src.value)
src.value = URL.createObjectURL(file)
resultUrl.value = ''
}
function onConfirm(payload: { blob: Blob }) { if (resultUrl.value) URL.revokeObjectURL(resultUrl.value)
resultUrl.value = URL.createObjectURL(payload.blob)
}
</script>

<template>
  <div class="image-crop-demo">
    <input type="file" accept="image/*" @change="onFileChange" />
    <YpImageCrop v-if="src" :src="src" :aspect="1" @confirm="onConfirm" />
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
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { ImageCrop } from 'yp-ui'

const src = ref('')
const resultUrl = ref('')
function onFileChange(e: Event) { const file = (e.target as HTMLInputElement).files?.[0] if (!file) return
if (src.value) URL.revokeObjectURL(src.value)
src.value = URL.createObjectURL(file)
resultUrl.value = ''
}
function onConfirm(payload: { blob: Blob }) { if (resultUrl.value) URL.revokeObjectURL(resultUrl.value)
resultUrl.value = URL.createObjectURL(payload.blob)
}
</script>

<template>
  <div class="image-crop-demo">
    <input type="file" accept="image/*" @change="onFileChange" />
    <yp-image-crop v-if="src" :src="src" :aspect="1" @confirm="onConfirm" />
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
</style>`,
  react: `import { useState } from 'react'
import { ImageCrop } from 'yp-react'

export function Demo() {
  const [src, setSrc] = useState('')
const [resultUrl, setResultUrl] = useState('')
function onFileChange(e: Event) { const file = (e.target as HTMLInputElement).files?.[0] if (!file) return
if (src.value) URL.revokeObjectURL(src.value)
src.value = URL.createObjectURL(file)
resultUrl.value = ''
  }
function onConfirm(payload: { blob: Blob }) { if (resultUrl.value) URL.revokeObjectURL(resultUrl.value)
resultUrl.value = URL.createObjectURL(payload.blob)
  }
return (
    <>
      <div className="image-crop-demo">
          <input type="file" accept="image/*" @change="onFileChange" />
          <ImageCrop vIf="src" src={src} aspect={1} onConfirm={onConfirm} />
          <div className="image-crop-demo__result">
            <p className="demo-note">裁切结果</p>
            <img :src="resultUrl" alt="cropped" />
          </div>
        </div>
    </>
  )
}`,
};
export const freeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { ImageCrop } from 'yp-plus'

const src = ref('')
const resultUrl = ref('')
function onFileChange(e: Event) { const file = (e.target as HTMLInputElement).files?.[0] if (!file) return
if (src.value) URL.revokeObjectURL(src.value)
src.value = URL.createObjectURL(file)
resultUrl.value = ''
}
function onConfirm(payload: { blob: Blob }) { if (resultUrl.value) URL.revokeObjectURL(resultUrl.value)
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
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { ImageCrop } from 'yp-ui'

const src = ref('')
const resultUrl = ref('')
function onFileChange(e: Event) { const file = (e.target as HTMLInputElement).files?.[0] if (!file) return
if (src.value) URL.revokeObjectURL(src.value)
src.value = URL.createObjectURL(file)
resultUrl.value = ''
}
function onConfirm(payload: { blob: Blob }) { if (resultUrl.value) URL.revokeObjectURL(resultUrl.value)
resultUrl.value = URL.createObjectURL(payload.blob)
}
</script>

<template>
  <div class="image-crop-demo">
    <input type="file" accept="image/*" @change="onFileChange" />
    <yp-image-crop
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
</style>`,
  react: `import { useState } from 'react'
import { ImageCrop } from 'yp-react'

export function Demo() {
  const [src, setSrc] = useState('')
const [resultUrl, setResultUrl] = useState('')
function onFileChange(e: Event) { const file = (e.target as HTMLInputElement).files?.[0] if (!file) return
if (src.value) URL.revokeObjectURL(src.value)
src.value = URL.createObjectURL(file)
resultUrl.value = ''
  }
function onConfirm(payload: { blob: Blob }) { if (resultUrl.value) URL.revokeObjectURL(resultUrl.value)
resultUrl.value = URL.createObjectURL(payload.blob)
  }
return (
    <>
      <div className="image-crop-demo">
          <input type="file" accept="image/*" @change="onFileChange" />
          <ImageCrop
            vIf="src"
            src={src}
            aspect={false}
            resizable
            movable
            zoomable
            onConfirm={onConfirm} />
          <div className="image-crop-demo__result">
            <p className="demo-note">裁切结果</p>
            <img :src="resultUrl" alt="cropped" />
          </div>
        </div>
    </>
  )
}`,
};
