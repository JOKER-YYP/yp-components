<script setup lang="ts">
import { ref } from "vue";
import { createMockUploadRequest, type UploadFileItem } from "yp-shared";
const fileList = ref<UploadFileItem[]>([]);
const request = createMockUploadRequest();
</script>

<template>
  <YpUpload
    v-model:file-list="fileList"
    drag
    multiple
    :http-request="request"
  />
</template>
