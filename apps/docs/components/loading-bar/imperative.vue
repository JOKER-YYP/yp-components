<template>
  <YpSpace>
    <YpButton theme="primary" @click="onStart">start</YpButton>
    <YpButton :disabled="!started" @click="onFinish">finish</YpButton>
    <YpButton theme="danger" @click="onError">error</YpButton>
  </YpSpace>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { loadingBar } from 'yp-plus'
const started = ref(false)
function onStart() { loadingBar.start() 
started.value = true }
function onFinish() { loadingBar.finish() 
started.value = false }
function onError() { loadingBar.error() 
started.value = false }
</script>
