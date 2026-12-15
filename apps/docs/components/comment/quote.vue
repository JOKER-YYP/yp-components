<script setup lang="ts">
import { ref } from 'vue'

const AVATAR_ME =
  'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png'
const AVATAR_OTHER =
  'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png'
const PARENT_AUTHOR = '王五'
const reply = ref('')
const replies = ref<
  {
    id: number
    author: string
    avatar: string
    text: string
    time: string
  }[]
>([
  {
    id: 0,
    author: '评论作者名B',
    avatar: AVATAR_ME,
    text: '这里是评论者写的评论内容。',
    time: '今天 16:38',
  },
])
let seq = 1
function formatNow() {
  const d = new Date()
const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
return `今天 ${hh}:${mm}`
}

function sendReply() {
  const text = reply.value.trim()
  if (!text)
return
  replies.value = [
    ...replies.value,
    {
      id: seq++,
      author: '我',
      avatar: AVATAR_ME,
      text,
      time: formatNow(),
    },
  ]
  reply.value = ''
}
</script>

<template>
  <YpComment
    :author="PARENT_AUTHOR"
    :avatar="AVATAR_OTHER"
    datetime="昨天 18:20"
    content="补充一点：文档里的别名表也很好用。"
    quote="张三：写得很清楚，学到了！"
  >
    <template #actions>
      <span>6</span>
      <span>回复</span>
    </template>
    <template #nested>
      <YpComment
        v-for="item in replies"
        :key="item.id"
        :author="item.author"
        :reply-to="PARENT_AUTHOR"
        :avatar="item.avatar"
        :datetime="item.time"
        :content="item.text"
      >
        <template #actions>
          <span>6</span>
          <span>回复</span>
        </template>
      </YpComment>
    </template>
    <template #reply>
      <div class="reply-box">
        <YpInput
          v-model="reply"
          type="textarea"
          :rows="2"
          placeholder="写下回复…"
        />
        <YpButton theme="primary" size="small" @click="sendReply">发送</YpButton>
      </div>
    </template>
  </YpComment>
</template>
<style scoped>
.reply-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}
</style>
