<script setup lang="ts">
import { ref } from "vue";
import { createMockUploadRequest, type UploadFileItem } from "yp-shared";
const fileList = ref<UploadFileItem[]>([]);
const request = createMockUploadRequest();
</script>

<template>
  <YpUpload v-model:file-list="fileList" :http-request="request" />
</template>
