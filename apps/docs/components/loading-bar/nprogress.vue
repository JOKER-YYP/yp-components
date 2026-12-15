<template>
  <YpSpace wrap>
    <YpButton @click="onSet">set(0.4)</YpButton>
    <YpButton @click="onInc">inc</YpButton>
    <YpButton theme="primary" @click="onDone">done</YpButton>
    <YpButton @click="onConfig">configure + start</YpButton>
  </YpSpace>
</template>
<script setup lang="ts">
import { loadingBar } from 'yp-plus'
function onSet() { loadingBar.set(0.4) }
function onInc() { loadingBar.inc() }
function onDone() { loadingBar.done() }
function onConfig() { loadingBar.configure({ color: '#13c2c2', height: 3, showSpinner: true, trickleSpeed: 400, }) 
loadingBar.start() 
setTimeout(() => loadingBar.done(), 1800) }
</script>
