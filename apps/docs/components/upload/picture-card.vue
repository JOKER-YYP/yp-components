<script setup lang="ts">
import { ref } from "vue";
import { createMockUploadRequest, type UploadFileItem } from "yp-shared";
const fileList = ref<UploadFileItem[]>([]);
const request = createMockUploadRequest();
</script>

<template>
  <YpUpload
    v-model:file-list="fileList"
    list-type="picture-card"
    accept="image/*"
    :limit="4"
    :http-request="request"
  />
</template>
