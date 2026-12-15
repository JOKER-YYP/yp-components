<script setup lang="ts">
import { ref } from "vue";
import { createMockUploadRequest, type UploadFileItem } from "yp-shared";
const fileList = ref<UploadFileItem[]>([]);
const request = createMockUploadRequest(400);
</script>

<template>
  <YpUpload v-model:file-list="fileList" directory :http-request="request">
    <YpButton>
      <template #icon>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 16V4m0 0 4 4m-4-4-4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </template>
      上传文件夹
    </YpButton>
  </YpUpload>
</template>
