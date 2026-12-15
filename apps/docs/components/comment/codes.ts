import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Comment } from 'yp-plus'
</script>

<template>
  <YpComment
    author="张三"
    avatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
    datetime="刚刚"
    content="写得很清楚，学到了！"
  />
</template>`,
  vue2: `<script>
import { Comment } from 'yp-ui'
</script>

<template>
  <yp-comment
    author="张三"
    avatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
    datetime="刚刚"
    content="写得很清楚，学到了！"
  />
</template>`,
  react: `import { Comment } from 'yp-react'

export function Demo() {
  return (
    <>
      <Comment
          author="张三"
          avatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
          datetime="刚刚"
          content="写得很清楚，学到了！" />
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Comment } from 'yp-plus'

const likes = ref(0)
const liked = ref(false)
function toggleLike() { liked.value = !liked.value likes.value +=
liked.value ? 1 : -1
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
        {{ liked ? "已赞" : "点赞" }} {{ likes }}
      </span>
      <span>回复</span>
    </template>
  </YpComment>
</template>

<style scoped>
.active {
  color: var(--yp-color-primary, #0052d9);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Comment } from 'yp-ui'

const likes = ref(0)
const liked = ref(false)
function toggleLike() { liked.value = !liked.value likes.value +=
liked.value ? 1 : -1
}
</script>

<template>
  <yp-comment
    author="李四"
    avatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
    datetime="2 小时前"
    content="赞同楼上。设计原则和资源整理得很到位。"
  >
    <template #actions>
      <span :class="{ active: liked }" @click="toggleLike">
        {{ liked ? "已赞" : "点赞" }} {{ likes }}
      </span>
      <span>回复</span>
    </template>
  </yp-comment>
</template>

<style scoped>
.active {
  color: var(--yp-color-primary, #0052d9);
}
</style>`,
  react: `import { useState } from 'react'
import { Comment } from 'yp-react'

export function Demo() {
  const [likes, setLikes] = useState(0)
const [liked, setLiked] = useState(false)
function toggleLike() { liked.value = !liked.value likes.value +=
liked.value ? 1 : -1
  }
return (
    <>
      <Comment
          author="李四"
          avatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
          datetime="2 小时前"
          content="赞同楼上。设计原则和资源整理得很到位。"
        >
          <>
            <span :class="{ active: liked }" @click="toggleLike">
              {{ liked ? "已赞" : "点赞" }} {{ likes }}
            </span>
            <span>回复</span>
          </>
        </Comment>
    </>
  )
}`,
};
export const nestedCodes: DemoCodes = {
  vue3: `<script setup>
import { Comment } from 'yp-plus'
</script>

<template>
  <YpComment
    author="韩索罗"
    avatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
    datetime="1 天前"
    content="我们提供一系列设计原则、实践模式与高质量设计资源。"
  >
    <template #actions> <span>回复</span> </template>
    <YpComment
      author="莱娅"
      avatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
      datetime="1 天前"
      content="同意，Sketch / Axure 资源对原型很有帮助。"
    >
      <template #actions> <span>回复</span> </template>
      <YpComment
        author="卢克"
        avatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
        datetime="20 小时前"
        content="嵌套回复也支持继续向下。"
      />
      <YpComment
        author="丘巴卡"
        avatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
        datetime="18 小时前"
        content="再嵌一层看看缩进效果。"
      />
    </YpComment>
  </YpComment>
</template>`,
  vue2: `<script>
import { Comment } from 'yp-ui'
</script>

<template>
  <yp-comment
    author="韩索罗"
    avatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
    datetime="1 天前"
    content="我们提供一系列设计原则、实践模式与高质量设计资源。"
  >
    <template #actions> <span>回复</span> </template>
    <yp-comment
      author="莱娅"
      avatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
      datetime="1 天前"
      content="同意，Sketch / Axure 资源对原型很有帮助。"
    >
      <template #actions> <span>回复</span> </template>
      <yp-comment
        author="卢克"
        avatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
        datetime="20 小时前"
        content="嵌套回复也支持继续向下。"
      />
      <yp-comment
        author="丘巴卡"
        avatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
        datetime="18 小时前"
        content="再嵌一层看看缩进效果。"
      />
    </yp-comment>
  </yp-comment>
</template>`,
  react: `import { Comment } from 'yp-react'

export function Demo() {
  return (
    <>
      <Comment
          author="韩索罗"
          avatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
          datetime="1 天前"
          content="我们提供一系列设计原则、实践模式与高质量设计资源。"
        >
          <> <span>回复</span> </>
          <Comment
            author="莱娅"
            avatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
            datetime="1 天前"
            content="同意，Sketch / Axure 资源对原型很有帮助。"
          >
            <> <span>回复</span> </>
            <Comment
              author="卢克"
              avatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
              datetime="20 小时前"
              content="嵌套回复也支持继续向下。" />
            <Comment
              author="丘巴卡"
              avatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
              datetime="18 小时前"
              content="再嵌一层看看缩进效果。" />
          </Comment>
        </Comment>
    </>
  )
}`,
};
export const quoteCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Comment, Input } from 'yp-plus'

const AVATAR_ME = 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png'
const AVATAR_OTHER = 'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png'
const PARENT_AUTHOR = '王五'
const reply = ref('')
const replies = ref([ { id: 0, author: '评论作者名B', avatar: AVATAR_ME, text: '这里是评论者写的评论内容。', time: '今天 16:38', },
])
let seq = 1
function formatNow() { const d = new Date()
const hh = String(d.getHours()).padStart(2, '0')
const mm = String(d.getMinutes()).padStart(2, '0')
return \`今天 \${hh}:\${mm}\`
}
function sendReply() { const text = reply.value.trim() if (!text)
return replies.value = [ ...replies.value, { id: seq++, author: '我', avatar: AVATAR_ME, text, time: formatNow, }, ]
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
    <template #actions> <span>6</span> <span>回复</span> </template>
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
        <template #actions> <span>6</span> <span>回复</span> </template>
      </YpComment>
    </template>
    <template #reply>
      <div class="reply-box">
        <YpInput
          v-model="reply"
          class="reply-input"
          placeholder="写下你的回复…"
          @keydown.enter.prevent="sendReply"
        />
        <YpButton
          type="primary"
          class="reply-send"
          :disabled="!reply.trim"
          @click="sendReply"
        >
          发送
        </YpButton>
      </div>
    </template>
  </YpComment>
</template>

<style scoped>
.reply-box {
  --reply-control-h: var(--yp-control-height-md, 32px);
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}
.reply-input {
  flex: 1;
  min-width: 0;
}
.reply-box :deep(.yp-input),
.reply-box :deep(.yp-input-wrap),
.reply-box :deep(.yp-input-wrap__row) {
  height: var(--reply-control-h);
  min-height: var(--reply-control-h);
}
.reply-send {
  flex-shrink: 0;
  height: var(--reply-control-h) !important;
  min-height: var(--reply-control-h) !important;
  padding-top: 0;
  padding-bottom: 0;
  box-sizing: border-box;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Comment, Input } from 'yp-ui'

const AVATAR_ME = 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png'
const AVATAR_OTHER = 'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png'
const PARENT_AUTHOR = '王五'
const reply = ref('')
const replies = ref([ { id: 0, author: '评论作者名B', avatar: AVATAR_ME, text: '这里是评论者写的评论内容。', time: '今天 16:38', },
])
let seq = 1
function formatNow() { const d = new Date()
const hh = String(d.getHours()).padStart(2, '0')
const mm = String(d.getMinutes()).padStart(2, '0')
return \`今天 \${hh}:\${mm}\`
}
function sendReply() { const text = reply.value.trim() if (!text)
return replies.value = [ ...replies.value, { id: seq++, author: '我', avatar: AVATAR_ME, text, time: formatNow, }, ]
reply.value = ''
}
</script>

<template>
  <yp-comment
    :author="PARENT_AUTHOR"
    :avatar="AVATAR_OTHER"
    datetime="昨天 18:20"
    content="补充一点：文档里的别名表也很好用。"
    quote="张三：写得很清楚，学到了！"
  >
    <template #actions> <span>6</span> <span>回复</span> </template>
    <template #nested>
      <yp-comment
        v-for="item in replies"
        :key="item.id"
        :author="item.author"
        :reply-to="PARENT_AUTHOR"
        :avatar="item.avatar"
        :datetime="item.time"
        :content="item.text"
      >
        <template #actions> <span>6</span> <span>回复</span> </template>
      </yp-comment>
    </template>
    <template #reply>
      <div class="reply-box">
        <yp-input
          v-model="reply"
          class="reply-input"
          placeholder="写下你的回复…"
          @keydown.enter.prevent="sendReply"
        />
        <yp-button
          type="primary"
          class="reply-send"
          :disabled="!reply.trim"
          @click="sendReply"
        >
          发送
        </yp-button>
      </div>
    </template>
  </yp-comment>
</template>

<style scoped>
.reply-box {
  --reply-control-h: var(--yp-control-height-md, 32px);
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}
.reply-input {
  flex: 1;
  min-width: 0;
}
.reply-box :deep(.yp-input),
.reply-box :deep(.yp-input-wrap),
.reply-box :deep(.yp-input-wrap__row) {
  height: var(--reply-control-h);
  min-height: var(--reply-control-h);
}
.reply-send {
  flex-shrink: 0;
  height: var(--reply-control-h) !important;
  min-height: var(--reply-control-h) !important;
  padding-top: 0;
  padding-bottom: 0;
  box-sizing: border-box;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Comment, Input } from 'yp-react'

export function Demo() {
  const [reply, setReply] = useState('')
const [replies, setReplies] = useState([ { id: 0, author: '评论作者名B', avatar: AVATAR_ME, text: '这里是评论者写的评论内容。', time: '今天 16:38', },
])
const AVATAR_ME = 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png'
  const AVATAR_OTHER = 'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png'
  const PARENT_AUTHOR = '王五'
  let seq = 1
function formatNow() { const d = new Date()
const hh = String(d.getHours()).padStart(2, '0')
const mm = String(d.getMinutes()).padStart(2, '0')
return \`今天 \${hh}:\${mm}\`
  }
function sendReply() { const text = reply.value.trim() if (!text)
return replies.value = [ ...replies.value, { id: seq++, author: '我', avatar: AVATAR_ME, text, time: formatNow, }, ]
reply.value = ''
  }
return (
    <>
      <Comment
          author={PARENT_AUTHOR}
          avatar={AVATAR_OTHER}
          datetime="昨天 18:20"
          content="补充一点：文档里的别名表也很好用。"
          quote="张三：写得很清楚，学到了！"
        >
          <> <span>6</span> <span>回复</span> </>
          <>
            <Comment
              vFor="item in replies"
              key={item.id}
              author={item.author}
              replyTo={PARENT_AUTHOR}
              avatar={item.avatar}
              datetime={item.time}
              content={item.text}
            >
              <> <span>6</span> <span>回复</span> </>
            </Comment>
          </>
          <>
            <div className="reply-box">
              <Input
                value={reply} onChange={setreply}
                className="reply-input"
                placeholder="写下你的回复…"
                @keydown.enter.prevent="sendReply" />
              <Button
                type="primary"
                className="reply-send"
                disabled={!reply.trim}
                onClick={sendReply}
              >
                发送
              </Button>
            </div>
          </>
        </Comment>
    </>
  )
}`,
};
