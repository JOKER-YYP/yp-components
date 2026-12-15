<script setup lang="ts">
import { ref } from 'vue'
const users = ['U', 'Lucy', 'Tom', 'Edward']
const colors = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae']
const gaps = [4, 3, 2, 1]
const idx = ref(0)
const gap = ref(4)
function nextUser() { idx.value = (idx.value + 1) % users.length
}
function nextGap() { const i = gaps.indexOf(gap.value) 
gap.value = gaps[(i + 1) % gaps.length]
}
</script>

<template>
  <div class="demo-avatar-scale">
    <YpAvatar size="lg" :gap="gap" :color="colors[idx]" text-color="#fff">
      {{ users[idx] }}
    </YpAvatar>
    <button type="button" class="btn" @click="nextUser">切换用户</button>
    <button type="button" class="btn" @click="nextGap">gap={{ gap }}</button>
  </div>
</template>
<style scoped>
.demo-avatar-scale {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.btn {
  padding: 4px 12px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  font-size: 13px;
}
</style>
