import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Empty } from 'yp-plus'
</script>

<template><YpEmpty /></template>`,
  vue2: `<script>
import { Empty } from 'yp-ui'
</script>

<template><yp-empty /></template>`,
  react: `import { Empty } from 'yp-react'

export function Demo() {
  return (
    <>
      <Empty />
    </>
  )
}`,
};

export const imageCodes: DemoCodes = {
  vue3: `<script setup>
import { Empty } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpEmpty description="default" />
    <YpEmpty image="simple" description="simple" />
    <YpEmpty :image-size="64" description="imageSize=64" />
    <YpEmpty :image="false" description="无插图" />
  </div>
</template>

<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Empty } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-empty description="default" />
    <yp-empty image="simple" description="simple" />
    <yp-empty :image-size="64" description="imageSize=64" />
    <yp-empty :image="false" description="无插图" />
  </div>
</template>

<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}
</style>`,
  react: `import { Empty } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Empty description="default" />
          <Empty image="simple" description="simple" />
          <Empty imageSize={64} description="imageSize=64" />
          <Empty image={false} description="无插图" />
        </div>
    </>
  )
}`,
};

export const typesCodes: DemoCodes = {
  vue3: `<script setup>
import { Empty } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpEmpty type="empty" description="暂无数据" />
    <YpEmpty type="success" title="成功" description="操作完成" />
    <YpEmpty type="fail" title="失败" description="请稍后重试" />
  </div>
</template>

<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Empty } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-empty type="empty" description="暂无数据" />
    <yp-empty type="success" title="成功" description="操作完成" />
    <yp-empty type="fail" title="失败" description="请稍后重试" />
  </div>
</template>

<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}
</style>`,
  react: `import { Empty } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Empty type="empty" description="暂无数据" />
          <Empty type="success" title="成功" description="操作完成" />
          <Empty type="fail" title="失败" description="请稍后重试" />
        </div>
    </>
  )
}`,
};

export const customCodes: DemoCodes = {
  vue3: `<script setup>
import { Empty } from 'yp-plus'

/** 内联 SVG data URI，避免依赖外网图片 */ const customImage =
  "data:image/svg+xml," +
  encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80" fill="none"> <rect x="20" y="18" width="80" height="48" rx="8" fill="#F2F3FF" stroke="#0052D9" stroke-width="2"/> <circle cx="44" cy="38" r="8" fill="#D9E1FF"/> <path d="M20 54 L48 40 L70 52 L100 30" stroke="#0052D9" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/> </svg>\`
  );
</script>

<template>
  <div class="demo-row">
    <YpEmpty
      :image="customImage"
      :image-size="80"
      description="自定义图片（image URL）"
    />
    <YpEmpty description="自定义图标（#image 插槽）">
      <template #image>
        <span class="custom-icon" aria-hidden="true">📭</span>
      </template>
    </YpEmpty>
    <YpEmpty description="自定义 SVG（#icon 插槽）">
      <template #icon>
        <svg class="custom-svg" viewBox="0 0 48 48" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="#E8F3FF"
            stroke="#0052D9"
            stroke-width="2"
          />
          <path
            d="M16 24h16M24 16v16"
            stroke="#0052D9"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </svg>
      </template>
    </YpEmpty>
  </div>
</template>

<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}
.custom-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  font-size: 40px;
  line-height: 1;
}
.custom-svg {
  width: 64px;
  height: 64px;
  display: block;
}
</style>`,
  vue2: `<script>
import { Empty } from 'yp-ui'

/** 内联 SVG data URI，避免依赖外网图片 */ const customImage =
  "data:image/svg+xml," +
  encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80" fill="none"> <rect x="20" y="18" width="80" height="48" rx="8" fill="#F2F3FF" stroke="#0052D9" stroke-width="2"/> <circle cx="44" cy="38" r="8" fill="#D9E1FF"/> <path d="M20 54 L48 40 L70 52 L100 30" stroke="#0052D9" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/> </svg>\`
  );
</script>

<template>
  <div class="demo-row">
    <yp-empty
      :image="customImage"
      :image-size="80"
      description="自定义图片（image URL）"
    />
    <yp-empty description="自定义图标（#image 插槽）">
      <template #image>
        <span class="custom-icon" aria-hidden="true">📭</span>
      </template>
    </yp-empty>
    <yp-empty description="自定义 SVG（#icon 插槽）">
      <template #icon>
        <svg class="custom-svg" viewBox="0 0 48 48" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="#E8F3FF"
            stroke="#0052D9"
            stroke-width="2"
          />
          <path
            d="M16 24h16M24 16v16"
            stroke="#0052D9"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </svg>
      </template>
    </yp-empty>
  </div>
</template>

<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}
.custom-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  font-size: 40px;
  line-height: 1;
}
.custom-svg {
  width: 64px;
  height: 64px;
  display: block;
}
</style>`,
  react: `import { Empty } from 'yp-react'

export function Demo() {
  /** 内联 SVG data URI，避免依赖外网图片 */ const customImage =
    "data:image/svg+xml," +
    encodeURIComponent(
      \`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80" fill="none"> <rect x="20" y="18" width="80" height="48" rx="8" fill="#F2F3FF" stroke="#0052D9" stroke-width="2"/> <circle cx="44" cy="38" r="8" fill="#D9E1FF"/> <path d="M20 54 L48 40 L70 52 L100 30" stroke="#0052D9" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/> </svg>\`
    );
  return (
    <>
      <div className="demo-row">
          <Empty
            image={customImage}
            imageSize={80}
            description="自定义图片（image URL）" />
          <Empty description="自定义图标（#image 插槽）">
            <>
              <span className="custom-icon" aria-hidden="true">📭</span>
            </>
          </Empty>
          <Empty description="自定义 SVG（#icon 插槽）">
            <>
              <svg className="custom-svg" viewBox="0 0 48 48" aria-hidden="true">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="#E8F3FF"
                  stroke="#0052D9"
                  stroke-width="2"
                />
                <path
                  d="M16 24h16M24 16v16"
                  stroke="#0052D9"
                  stroke-width="2.5"
                  stroke-linecap="round"
                />
              </svg>
            </>
          </Empty>
        </div>
    </>
  )
}`,
};

export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Empty } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpEmpty size="sm" description="sm / small" />
    <YpEmpty size="md" description="md / medium" />
    <YpEmpty size="lg" description="lg / large" />
  </div>
</template>

<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
  align-items: end;
}
</style>`,
  vue2: `<script>
import { Empty } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-empty size="sm" description="sm / small" />
    <yp-empty size="md" description="md / medium" />
    <yp-empty size="lg" description="lg / large" />
  </div>
</template>

<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
  align-items: end;
}
</style>`,
  react: `import { Empty } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Empty size="sm" description="sm / small" />
          <Empty size="md" description="md / medium" />
          <Empty size="lg" description="lg / large" />
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Empty } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpEmpty description="还没有任何记录">
      <YpButton theme="primary">创建一条</YpButton>
    </YpEmpty>
    <YpEmpty title="空空如也" description="可以用 action 插槽">
      <template #action> <YpButton>返回首页</YpButton> </template>
    </YpEmpty>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>`,
  vue2: `<script>
import { Button, Empty } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-empty description="还没有任何记录">
      <yp-button theme="primary">创建一条</yp-button>
    </yp-empty>
    <yp-empty title="空空如也" description="可以用 action 插槽">
      <template #action> <yp-button>返回首页</yp-button> </template>
    </yp-empty>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>`,
  react: `import { Button, Empty } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Empty description="还没有任何记录">
            <Button theme="primary">创建一条</Button>
          </Empty>
          <Empty title="空空如也" description="可以用 action 插槽">
            <> <Button>返回首页</Button> </>
          </Empty>
        </div>
    </>
  )
}`,
};
