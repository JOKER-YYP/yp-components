<script setup lang="ts">
import { ref } from 'vue'

const likes = ref(0)
const liked = ref(false)

function toggleLike() {
  liked.value = !liked.value
  likes.value += liked.value ? 1 : -1
}
</script>

<template>
  <YpComment
    author="李四"
    avatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
    datetime="2 小时前"
    content="赞同楼上。设计原则和资源整理得很到位。"
  >
    <template #actions>
      <span :class="{ active: liked }" @click="toggleLike">
        {{ liked ? '已赞' : '点赞' }} {{ likes }}
      </span>
      <span>回复</span>
    </template>
  </YpComment>
</template>
<style scoped>
.active {
  color: var(--yp-color-primary, #1a66ff);
}
</style>
