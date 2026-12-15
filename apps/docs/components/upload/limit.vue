<script setup lang="ts">
import { ref } from 'vue'
import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'
const fileList = ref<UploadFileItem[]>([])
const tip = ref('')
const request = createMockUploadRequest()
function onExceed(files: File[]) { tip.value = `最多 3 个文件，本次选择了 ${files.length} 个` }
</script>

<template>
  <div>
    <YpUpload
      v-model:file-list="fileList"
      multiple
      :max-count="3"
      :http-request="request"
      @exceed="onExceed"
    />
    <p v-if="tip" class="demo-note">{{ tip }}</p>
  </div>
</template>
