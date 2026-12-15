import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Skeleton } from 'yp-plus'
</script>

<template>
  <div class="demo-stack"><YpSkeleton /> <YpSkeleton :rows="5" /></div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 480px;
}
</style>`,
  vue2: `<script>
import { Skeleton } from 'yp-ui'
</script>

<template>
  <div class="demo-stack"><yp-skeleton /> <yp-skeleton :rows="5" /></div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 480px;
}
</style>`,
  react: `import { Skeleton } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack"><Skeleton /> <Skeleton rows={5} /></div>
    </>
  )
}`,
};

export const animatedCodes: DemoCodes = {
  vue3: `<script setup>
import { Skeleton } from 'yp-plus'
</script>

<template>
  <div class="demo-stack">
    <YpSkeleton active :rows="3" />
    <YpSkeleton animation="flashed" :rows="3" />
    <YpSkeleton :active="false" :rows="3" />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 480px;
}
</style>`,
  vue2: `<script>
import { Skeleton } from 'yp-ui'
</script>

<template>
  <div class="demo-stack">
    <yp-skeleton active :rows="3" />
    <yp-skeleton animation="flashed" :rows="3" />
    <yp-skeleton :active="false" :rows="3" />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 480px;
}
</style>`,
  react: `import { Skeleton } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack">
          <Skeleton active rows={3} />
          <Skeleton animation="flashed" rows={3} />
          <Skeleton active={false} rows={3} />
        </div>
    </>
  )
}`,
};

export const avatarCodes: DemoCodes = {
  vue3: `<script setup>
import { Skeleton } from 'yp-plus'
</script>

<template>
  <div class="demo-stack">
    <YpSkeleton avatar active :rows="3" />
    <YpSkeleton
      active
      round
      :avatar="{ shape: 'square', size: 'large' }"
      :title="{ width: '30%' }"
      :paragraph="{ rows: 2, width: ['100%', '80%'] }"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 480px;
}
</style>`,
  vue2: `<script>
import { Skeleton } from 'yp-ui'
</script>

<template>
  <div class="demo-stack">
    <yp-skeleton avatar active :rows="3" />
    <yp-skeleton
      active
      round
      :avatar="{ shape: 'square', size: 'large' }"
      :title="{ width: '30%' }"
      :paragraph="{ rows: 2, width: ['100%', '80%'] }"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 480px;
}
</style>`,
  react: `import { Skeleton } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack">
          <Skeleton avatar active rows={3} />
          <Skeleton
            active
            round
            avatar={{ shape: 'square', size: 'large' }}
            title={{ width: '30%' }}
            paragraph={{ rows: 2, width: ['100%', '80%'] }} />
        </div>
    </>
  )
}`,
};

export const templateCodes: DemoCodes = {
  vue3: `<script setup>
import { Skeleton, SkeletonItem } from 'yp-plus'
</script>

<template>
  <YpSkeleton style="width: 240px" animated>
    <template #template>
      <YpSkeletonItem variant="image" style="width: 240px; height: 160px" />
      <div style="padding: 14px 0 0">
        <YpSkeletonItem variant="h3" style="width: 50%" />
        <div
          style="
            display: flex;
            align-items: center;
            margin-top: 16px;
            height: 16px;
          "
        >
          <YpSkeletonItem variant="text" style="margin-right: 16px" />
          <YpSkeletonItem variant="text" style="width: 30%" />
        </div>
      </div>
    </template>
  </YpSkeleton>
</template>`,
  vue2: `<script>
import { Skeleton, SkeletonItem } from 'yp-ui'
</script>

<template>
  <yp-skeleton style="width: 240px" animated>
    <template #template>
      <yp-skeleton-item variant="image" style="width: 240px; height: 160px" />
      <div style="padding: 14px 0 0">
        <yp-skeleton-item variant="h3" style="width: 50%" />
        <div
          style="
            display: flex;
            align-items: center;
            margin-top: 16px;
            height: 16px;
          "
        >
          <yp-skeleton-item variant="text" style="margin-right: 16px" />
          <yp-skeleton-item variant="text" style="width: 30%" />
        </div>
      </div>
    </template>
  </yp-skeleton>
</template>`,
  react: `import { Skeleton, SkeletonItem } from 'yp-react'

export function Demo() {
  return (
    <>
      <Skeleton style={{ width: 240 }} animated>
          <>
            <SkeletonItem variant="image" style={{ width: 240 }} />
            <div style="padding: 14px 0 0">
              <SkeletonItem variant="h3" style="width: 50%" />
              <div
                style="
                  display: flex;
                  align-items: center;
                  margin-top: 16px;
                  height: 16px;
                "
              >
                <SkeletonItem variant="text" style="margin-right: 16px" />
                <SkeletonItem variant="text" style="width: 30%" />
              </div>
            </div>
          </>
        </Skeleton>
    </>
  )
}`,
};

export const loadingCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Skeleton, SkeletonItem, Switch } from 'yp-plus'

const loading = ref(true)
</script>

<template>
  <div class="demo-stack">
    <div class="demo-toolbar">
      <span>加载中</span> <YpSwitch v-model="loading" />
    </div>
    <YpSkeleton
      style="width: 240px"
      :loading="loading"
      animated
      :throttle="{ leading: 300, trailing: 300 }"
    >
      <template #template>
        <YpSkeletonItem variant="image" style="width: 240px; height: 160px" />
        <div style="padding: 14px 0 0">
          <YpSkeletonItem variant="h3" style="width: 50%" />
          <div
            style="
              display: flex;
              align-items: center;
              margin-top: 16px;
              height: 16px;
            "
          >
            <YpSkeletonItem variant="text" style="margin-right: 16px" />
            <YpSkeletonItem variant="text" style="width: 30%" />
          </div>
        </div>
      </template>
      <div class="demo-card">
        <div class="demo-card__cover" />
        <div class="demo-card__body">
          <h3>美味汉堡</h3>
          <p>加载完成后展示真实内容。</p>
        </div>
      </div>
    </YpSkeleton>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}
.demo-card {
  width: 240px;
  border: 1px solid var(--yp-color-border, #e5e6eb);
  border-radius: 8px;
  overflow: hidden;
}
.demo-card__cover {
  height: 160px;
  background: linear-gradient(135deg, #f5d6a8, #e8a87c);
}
.demo-card__body {
  padding: 14px;
}
.demo-card__body h3 {
  margin: 0 0 8px;
  font-size: 16px;
}
.demo-card__body p {
  margin: 0;
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { Skeleton, SkeletonItem, Switch } from 'yp-ui'

export default {
  data() {
    return {
    loading: true,
    }
  },
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-toolbar">
      <span>加载中</span> <yp-switch v-model="loading" />
    </div>
    <yp-skeleton
      style="width: 240px"
      :loading="loading"
      animated
      :throttle="{ leading: 300, trailing: 300 }"
    >
      <template #template>
        <yp-skeleton-item variant="image" style="width: 240px; height: 160px" />
        <div style="padding: 14px 0 0">
          <yp-skeleton-item variant="h3" style="width: 50%" />
          <div
            style="
              display: flex;
              align-items: center;
              margin-top: 16px;
              height: 16px;
            "
          >
            <yp-skeleton-item variant="text" style="margin-right: 16px" />
            <yp-skeleton-item variant="text" style="width: 30%" />
          </div>
        </div>
      </template>
      <div class="demo-card">
        <div class="demo-card__cover" />
        <div class="demo-card__body">
          <h3>美味汉堡</h3>
          <p>加载完成后展示真实内容。</p>
        </div>
      </div>
    </yp-skeleton>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}
.demo-card {
  width: 240px;
  border: 1px solid var(--yp-color-border, #e5e6eb);
  border-radius: 8px;
  overflow: hidden;
}
.demo-card__cover {
  height: 160px;
  background: linear-gradient(135deg, #f5d6a8, #e8a87c);
}
.demo-card__body {
  padding: 14px;
}
.demo-card__body h3 {
  margin: 0 0 8px;
  font-size: 16px;
}
.demo-card__body p {
  margin: 0;
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 13px;
}
</style>`,
  react: `import { useState } from 'react'
import { Skeleton, SkeletonItem, Switch } from 'yp-react'

export function Demo() {
  const [loading, setLoading] = useState(true)
  return (
    <>
      <div className="demo-stack">
          <div className="demo-toolbar">
            <span>加载中</span> <Switch value={loading} onChange={setloading} />
          </div>
          <Skeleton
            style={{ width: 240 }}
            loading={loading}
            animated
            throttle={{ leading: 300, trailing: 300 }}
          >
            <>
              <SkeletonItem variant="image" style={{ width: 240 }} />
              <div style="padding: 14px 0 0">
                <SkeletonItem variant="h3" style="width: 50%" />
                <div
                  style="
                    display: flex;
                    align-items: center;
                    margin-top: 16px;
                    height: 16px;
                  "
                >
                  <SkeletonItem variant="text" style="margin-right: 16px" />
                  <SkeletonItem variant="text" style="width: 30%" />
                </div>
              </div>
            </>
            <div className="demo-card">
              <div className="demo-card__cover" />
              <div className="demo-card__body">
                <h3>美味汉堡</h3>
                <p>加载完成后展示真实内容。</p>
              </div>
            </div>
          </Skeleton>
        </div>
    </>
  )
}`,
};

export const themeCodes: DemoCodes = {
  vue3: `<script setup>
import { Skeleton } from 'yp-plus'

import type { SkeletonTheme } from 'yp-shared'
const themes = ['text', 'avatar', 'paragraph', 'avatar-text', 'tab', 'article']
</script>

<template>
  <div class="demo-grid">
    <div v-for="t in themes" :key="t" class="demo-cell">
      <div class="demo-label">{{ t }}</div>
      <YpSkeleton :theme="t" animation="gradient" />
    </div>
  </div>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
}
.demo-label {
  margin-bottom: 8px;
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { Skeleton } from 'yp-ui'

import type { SkeletonTheme } from 'yp-shared'
const themes = ['text', 'avatar', 'paragraph', 'avatar-text', 'tab', 'article']
</script>

<template>
  <div class="demo-grid">
    <div v-for="t in themes" :key="t" class="demo-cell">
      <div class="demo-label">{{ t }}</div>
      <yp-skeleton :theme="t" animation="gradient" />
    </div>
  </div>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
}
.demo-label {
  margin-bottom: 8px;
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 13px;
}
</style>`,
  react: `import { Skeleton } from 'yp-react'

export function Demo() {
  const themes = ['text', 'avatar', 'paragraph', 'avatar-text', 'tab', 'article']
  return (
    <>
      <div className="demo-grid">
          <div :key="t" className="demo-cell">
            <div className="demo-label">{{ t }}</div>
            <Skeleton theme={t} animation="gradient" />
          </div>
        </div>
    </>
  )
}`,
};

export const itemsCodes: DemoCodes = {
  vue3: `<script setup>
import { Skeleton, SkeletonItem } from 'yp-plus'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <YpSkeletonItem variant="circle" active />
      <YpSkeletonItem variant="button" active />
      <YpSkeletonItem variant="input" active />
      <YpSkeletonItem variant="text" style="width: 120px" active />
    </div>
    <div class="demo-row">
      <YpSkeletonItem variant="h1" style="width: 200px" active />
      <YpSkeletonItem variant="caption" style="width: 80px" active />
    </div>
    <YpSkeleton :width="120" :height="120" circle animated />
    <YpSkeleton text :width="180" animated />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>`,
  vue2: `<script>
import { Skeleton, SkeletonItem } from 'yp-ui'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <yp-skeleton-item variant="circle" active />
      <yp-skeleton-item variant="button" active />
      <yp-skeleton-item variant="input" active />
      <yp-skeleton-item variant="text" style="width: 120px" active />
    </div>
    <div class="demo-row">
      <yp-skeleton-item variant="h1" style="width: 200px" active />
      <yp-skeleton-item variant="caption" style="width: 80px" active />
    </div>
    <yp-skeleton :width="120" :height="120" circle animated />
    <yp-skeleton text :width="180" animated />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>`,
  react: `import { Skeleton, SkeletonItem } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack">
          <div className="demo-row">
            <SkeletonItem variant="circle" active />
            <SkeletonItem variant="button" active />
            <SkeletonItem variant="input" active />
            <SkeletonItem variant="text" style={{ width: 120 }}
active />
          </div>
          <div className="demo-row">
            <SkeletonItem variant="h1" style={{ width: 200 }}
active />
            <SkeletonItem variant="caption" style={{ width: 80 }}
active />
          </div>
          <Skeleton width={120} height={120} circle animated />
          <Skeleton text width={180} animated />
        </div>
    </>
  )
}`,
};
