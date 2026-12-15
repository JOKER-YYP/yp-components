import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Avatar } from 'yp-plus'
</script>

<template>
  <div class="demo-avatar-basic">
    <div class="row">
      <YpAvatar :size="64">YP</YpAvatar> <YpAvatar size="lg">YP</YpAvatar>
      <YpAvatar>YP</YpAvatar> <YpAvatar size="sm">YP</YpAvatar>
    </div>
    <div class="row">
      <YpAvatar shape="square" :size="64">YP</YpAvatar>
      <YpAvatar shape="square" size="lg">YP</YpAvatar>
      <YpAvatar shape="square">YP</YpAvatar>
      <YpAvatar shape="square" size="sm">YP</YpAvatar>
    </div>
  </div>
</template>

<style scoped>
.demo-avatar-basic {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Avatar } from 'yp-ui'
</script>

<template>
  <div class="demo-avatar-basic">
    <div class="row">
      <yp-avatar :size="64">YP</yp-avatar> <yp-avatar size="lg">YP</yp-avatar>
      <yp-avatar>YP</yp-avatar> <yp-avatar size="sm">YP</yp-avatar>
    </div>
    <div class="row">
      <yp-avatar shape="square" :size="64">YP</yp-avatar>
      <yp-avatar shape="square" size="lg">YP</yp-avatar>
      <yp-avatar shape="square">YP</yp-avatar>
      <yp-avatar shape="square" size="sm">YP</yp-avatar>
    </div>
  </div>
</template>

<style scoped>
.demo-avatar-basic {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>`,
  react: `import { Avatar } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-avatar-basic">
          <div className="row">
            <Avatar size={64}>YP</Avatar> <Avatar size="lg">YP</Avatar>
            <Avatar>YP</Avatar> <Avatar size="sm">YP</Avatar>
          </div>
          <div className="row">
            <Avatar shape="square" size={64}>YP</Avatar>
            <Avatar shape="square" size="lg">YP</Avatar>
            <Avatar shape="square">YP</Avatar>
            <Avatar shape="square" size="sm">YP</Avatar>
          </div>
        </div>
    </>
  )
}`,
};
export const typesCodes: DemoCodes = {
  vue3: `<script setup>
import { Avatar } from 'yp-plus'

const img =
  "https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg";
</script>

<template>
  <div class="demo-avatar-types">
    <YpAvatar color="#87d068" text-color="#fff">
      <template #icon> <span aria-hidden="true">👤</span> </template>
    </YpAvatar>
    <YpAvatar>U</YpAvatar> <YpAvatar :size="40">USER</YpAvatar>
    <YpAvatar :src="img" alt="Ant" />
    <YpAvatar :image="img" alt="TD image 别名" />
    <YpAvatar color="#f56a00" text-color="#fff">U</YpAvatar>
    <YpAvatar bordered :src="img" />
  </div>
</template>

<style scoped>
.demo-avatar-types {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Avatar } from 'yp-ui'

const img =
  "https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg";
</script>

<template>
  <div class="demo-avatar-types">
    <yp-avatar color="#87d068" text-color="#fff">
      <template #icon> <span aria-hidden="true">👤</span> </template>
    </yp-avatar>
    <yp-avatar>U</yp-avatar> <yp-avatar :size="40">USER</yp-avatar>
    <yp-avatar :src="img" alt="Ant" />
    <yp-avatar :image="img" alt="TD image 别名" />
    <yp-avatar color="#f56a00" text-color="#fff">U</yp-avatar>
    <yp-avatar bordered :src="img" />
  </div>
</template>

<style scoped>
.demo-avatar-types {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>`,
  react: `import { Avatar } from 'yp-react'

export function Demo() {
  const img =
    "https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg";
  return (
    <>
      <div className="demo-avatar-types">
          <Avatar color="#87d068" textColor="#fff">
            <> <span aria-hidden="true">👤</span> </>
          </Avatar>
          <Avatar>U</Avatar> <Avatar size={40}>USER</Avatar>
          <Avatar src={img} alt="Ant" />
          <Avatar image={img} alt="TD image 别名" />
          <Avatar color="#f56a00" textColor="#fff">U</Avatar>
          <Avatar bordered src={img} />
        </div>
    </>
  )
}`,
};
export const scaleCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Avatar } from 'yp-plus'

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
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Avatar } from 'yp-ui'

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
    <yp-avatar size="lg" :gap="gap" :color="colors[idx]" text-color="#fff">
      {{ users[idx] }}
    </yp-avatar>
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
</style>`,
  react: `import { useState } from 'react'
import { Avatar } from 'yp-react'

export function Demo() {
  const [idx, setIdx] = useState(0)
const [gap, setGap] = useState(4)
const users = ['U', 'Lucy', 'Tom', 'Edward']
  const colors = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae']
  const gaps = [4, 3, 2, 1]
function nextUser() { idx.value = (idx.value + 1) % users.length
  }
function nextGap() { const i = gaps.indexOf(gap.value) 
gap.value = gaps[(i + 1) % gaps.length]
  }
return (
    <>
      <div className="demo-avatar-scale">
          <Avatar size="lg" gap={gap} color={colors[idx]} textColor="#fff">
            {{ users[idx] }}
          </Avatar>
          <button type="button" className="btn" @click="nextUser">切换用户</button>
          <button type="button" className="btn" @click="nextGap">gap={{ gap }}</button>
        </div>
    </>
  )
}`,
};
export const fitCodes: DemoCodes = {
  vue3: `<script setup>
import { Avatar } from 'yp-plus'

const fits = ["fill", "contain", "cover", "none", "scale-down"];
const url =
  "https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg";
</script>

<template>
  <div class="demo-avatar-fit">
    <div v-for="f in fits" :key="f" class="block">
      <span class="title">{{ f }}</span>
      <YpAvatar shape="square" :size="100" :fit="f" :src="url" />
    </div>
  </div>
</template>

<style scoped>
.demo-avatar-fit {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  text-align: center;
}
.block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.title {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { Avatar } from 'yp-ui'

const fits = ["fill", "contain", "cover", "none", "scale-down"];
const url =
  "https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg";
</script>

<template>
  <div class="demo-avatar-fit">
    <div v-for="f in fits" :key="f" class="block">
      <span class="title">{{ f }}</span>
      <yp-avatar shape="square" :size="100" :fit="f" :src="url" />
    </div>
  </div>
</template>

<style scoped>
.demo-avatar-fit {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  text-align: center;
}
.block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.title {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { Avatar } from 'yp-react'

export function Demo() {
  const fits = ["fill", "contain", "cover", "none", "scale-down"];
  const url =
    "https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg";
  return (
    <>
      <div className="demo-avatar-fit">
          <div :key="f" className="block">
            <span className="title">{{ f }}</span>
            <Avatar shape="square" size={100} fit={f} src={url} />
          </div>
        </div>
    </>
  )
}`,
};
export const fallbackCodes: DemoCodes = {
  vue3: `<script setup>
import { Avatar } from 'yp-plus'
</script>

<template>
  <div class="demo-avatar-fallback">
    <YpAvatar src="https://example.com/not-exist.jpg">A</YpAvatar>
    <YpAvatar src="https://example.com/not-exist.jpg">ABC</YpAvatar>
    <YpAvatar
      src="https://example.com/not-exist.jpg"
      fallback-src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    />
  </div>
</template>

<style scoped>
.demo-avatar-fallback {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Avatar } from 'yp-ui'
</script>

<template>
  <div class="demo-avatar-fallback">
    <yp-avatar src="https://example.com/not-exist.jpg">A</yp-avatar>
    <yp-avatar src="https://example.com/not-exist.jpg">ABC</yp-avatar>
    <yp-avatar
      src="https://example.com/not-exist.jpg"
      fallback-src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    />
  </div>
</template>

<style scoped>
.demo-avatar-fallback {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>`,
  react: `import { Avatar } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-avatar-fallback">
          <Avatar src="https://example.com/not-exist.jpg">A</Avatar>
          <Avatar src="https://example.com/not-exist.jpg">ABC</Avatar>
          <Avatar
            src="https://example.com/not-exist.jpg"
            fallbackSrc="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg" />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Avatar, AvatarGroup } from 'yp-plus'

const img =
  "https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg";
</script>

<template>
  <div class="demo-avatar-group">
    <YpAvatarGroup :max="3" size="lg">
      <YpAvatar :src="img" />
      <YpAvatar color="#f56a00" text-color="#fff">甲</YpAvatar>
      <YpAvatar color="#7265e6" text-color="#fff">乙</YpAvatar>
      <YpAvatar color="#ffbf00" text-color="#fff">丙</YpAvatar>
      <YpAvatar color="#00a2ae" text-color="#fff">丁</YpAvatar>
    </YpAvatarGroup>
    <YpAvatarGroup :max-count="2" cascading="left-up" shape="square" :gap="-10">
      <YpAvatar color="#f56a00" text-color="#fff">A</YpAvatar>
      <YpAvatar color="#7265e6" text-color="#fff">B</YpAvatar>
      <YpAvatar color="#00a2ae" text-color="#fff">C</YpAvatar>
    </YpAvatarGroup>
  </div>
</template>

<style scoped>
.demo-avatar-group {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Avatar, AvatarGroup } from 'yp-ui'

const img =
  "https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg";
</script>

<template>
  <div class="demo-avatar-group">
    <yp-avatar-group :max="3" size="lg">
      <yp-avatar :src="img" />
      <yp-avatar color="#f56a00" text-color="#fff">甲</yp-avatar>
      <yp-avatar color="#7265e6" text-color="#fff">乙</yp-avatar>
      <yp-avatar color="#ffbf00" text-color="#fff">丙</yp-avatar>
      <yp-avatar color="#00a2ae" text-color="#fff">丁</yp-avatar>
    </yp-avatar-group>
    <yp-avatar-group :max-count="2" cascading="left-up" shape="square" :gap="-10">
      <yp-avatar color="#f56a00" text-color="#fff">A</yp-avatar>
      <yp-avatar color="#7265e6" text-color="#fff">B</yp-avatar>
      <yp-avatar color="#00a2ae" text-color="#fff">C</yp-avatar>
    </yp-avatar-group>
  </div>
</template>

<style scoped>
.demo-avatar-group {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
</style>`,
  react: `import { Avatar, AvatarGroup } from 'yp-react'

export function Demo() {
  const img =
    "https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg";
  return (
    <>
      <div className="demo-avatar-group">
          <AvatarGroup max={3} size="lg">
            <Avatar src={img} />
            <Avatar color="#f56a00" textColor="#fff">甲</Avatar>
            <Avatar color="#7265e6" textColor="#fff">乙</Avatar>
            <Avatar color="#ffbf00" textColor="#fff">丙</Avatar>
            <Avatar color="#00a2ae" textColor="#fff">丁</Avatar>
          </AvatarGroup>
          <AvatarGroup maxCount={2} cascading="left-up" shape="square" gap={-10}>
            <Avatar color="#f56a00" textColor="#fff">A</Avatar>
            <Avatar color="#7265e6" textColor="#fff">B</Avatar>
            <Avatar color="#00a2ae" textColor="#fff">C</Avatar>
          </AvatarGroup>
        </div>
    </>
  )
}`,
};
