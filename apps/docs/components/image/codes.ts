import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Image, Space } from 'yp-plus'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpSpace wrap>
    <YpImage :src="src" alt="fill" fit="fill" :width="120" :height="120" />
    <YpImage
      :src="src"
      alt="contain"
      fit="contain"
      :width="120"
      :height="120"
    />
    <YpImage :src="src" alt="cover" fit="cover" :width="120" :height="120" />
    <YpImage :src="src" alt="none" fit="none" :width="120" :height="120" />
    <YpImage
      :src="src"
      alt="scale-down"
      fit="scale-down"
      :width="120"
      :height="120"
    />
  </YpSpace>
</template>`,
  vue2: `<script>
import { Image, Space } from 'yp-ui'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <yp-space wrap>
    <yp-image :src="src" alt="fill" fit="fill" :width="120" :height="120" />
    <yp-image
      :src="src"
      alt="contain"
      fit="contain"
      :width="120"
      :height="120"
    />
    <yp-image :src="src" alt="cover" fit="cover" :width="120" :height="120" />
    <yp-image :src="src" alt="none" fit="none" :width="120" :height="120" />
    <yp-image
      :src="src"
      alt="scale-down"
      fit="scale-down"
      :width="120"
      :height="120"
    />
  </yp-space>
</template>`,
  react: `import { Image, Space } from 'yp-react'

export function Demo() {
  const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
  return (
    <>
      <Space wrap>
          <Image src={src} alt="fill" fit="fill" width={120} height={120} />
          <Image
            src={src}
            alt="contain"
            fit="contain"
            width={120}
            height={120} />
          <Image src={src} alt="cover" fit="cover" width={120} height={120} />
          <Image src={src} alt="none" fit="none" width={120} height={120} />
          <Image
            src={src}
            alt="scale-down"
            fit="scale-down"
            width={120}
            height={120} />
        </Space>
    </>
  )
}`,
};

export const shapeCodes: DemoCodes = {
  vue3: `<script setup>
import { Image, Space } from 'yp-plus'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpSpace wrap align="center">
    <YpImage
      :src="src"
      alt="square"
      shape="square"
      :width="100"
      :height="100"
      fit="cover"
    />
    <YpImage
      :src="src"
      alt="round"
      shape="round"
      :width="100"
      :height="100"
      fit="cover"
    />
    <YpImage
      :src="src"
      alt="circle"
      shape="circle"
      :width="100"
      :height="100"
      fit="cover"
    />
  </YpSpace>
</template>`,
  vue2: `<script>
import { Image, Space } from 'yp-ui'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <yp-space wrap align="center">
    <yp-image
      :src="src"
      alt="square"
      shape="square"
      :width="100"
      :height="100"
      fit="cover"
    />
    <yp-image
      :src="src"
      alt="round"
      shape="round"
      :width="100"
      :height="100"
      fit="cover"
    />
    <yp-image
      :src="src"
      alt="circle"
      shape="circle"
      :width="100"
      :height="100"
      fit="cover"
    />
  </yp-space>
</template>`,
  react: `import { Image, Space } from 'yp-react'

export function Demo() {
  const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
  return (
    <>
      <Space wrap align="center">
          <Image
            src={src}
            alt="square"
            shape="square"
            width={100}
            height={100}
            fit="cover" />
          <Image
            src={src}
            alt="round"
            shape="round"
            width={100}
            height={100}
            fit="cover" />
          <Image
            src={src}
            alt="circle"
            shape="circle"
            width={100}
            height={100}
            fit="cover" />
        </Space>
    </>
  )
}`,
};

export const galleryCodes: DemoCodes = {
  vue3: `<script setup>
import { Image, Space } from 'yp-plus'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpSpace wrap>
    <YpImage
      :src="src"
      alt="gallery"
      gallery
      :width="160"
      :height="120"
      fit="cover"
      overlay-content="图集"
    />
    <YpImage
      :src="src"
      alt="hover overlay"
      :width="160"
      :height="120"
      fit="cover"
      overlay-trigger="hover"
      overlay-content="查看详情"
    />
  </YpSpace>
</template>`,
  vue2: `<script>
import { Image, Space } from 'yp-ui'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <yp-space wrap>
    <yp-image
      :src="src"
      alt="gallery"
      gallery
      :width="160"
      :height="120"
      fit="cover"
      overlay-content="图集"
    />
    <yp-image
      :src="src"
      alt="hover overlay"
      :width="160"
      :height="120"
      fit="cover"
      overlay-trigger="hover"
      overlay-content="查看详情"
    />
  </yp-space>
</template>`,
  react: `import { Image, Space } from 'yp-react'

export function Demo() {
  const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
  return (
    <>
      <Space wrap>
          <Image
            src={src}
            alt="gallery"
            gallery
            width={160}
            height={120}
            fit="cover"
            overlayContent="图集" />
          <Image
            src={src}
            alt="hover overlay"
            width={160}
            height={120}
            fit="cover"
            overlayTrigger="hover"
            overlayContent="查看详情" />
        </Space>
    </>
  )
}`,
};

export const fallbackCodes: DemoCodes = {
  vue3: `<script setup>
import { Image, Space } from 'yp-plus'

const bad = "https://cdn.example.com/not-found.png";
const fallback = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpSpace wrap>
    <YpImage
      :src="bad"
      :fallback="fallback"
      alt="fallback"
      :width="160"
      :height="120"
      fit="cover"
    />
    <YpImage :src="bad" alt="error slot" :width="160" :height="120" fit="cover">
      <template #error>图片加载失败</template>
    </YpImage>
  </YpSpace>
</template>`,
  vue2: `<script>
import { Image, Space } from 'yp-ui'

const bad = "https://cdn.example.com/not-found.png";
const fallback = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <yp-space wrap>
    <yp-image
      :src="bad"
      :fallback="fallback"
      alt="fallback"
      :width="160"
      :height="120"
      fit="cover"
    />
    <yp-image :src="bad" alt="error slot" :width="160" :height="120" fit="cover">
      <template #error>图片加载失败</template>
    </yp-image>
  </yp-space>
</template>`,
  react: `import { Image, Space } from 'yp-react'

export function Demo() {
  const bad = "https://cdn.example.com/not-found.png";
  const fallback = "https://tdesign.gtimg.com/demo/demo-image-1.png";
  return (
    <>
      <Space wrap>
          <Image
            src={bad}
            fallback={fallback}
            alt="fallback"
            width={160}
            height={120}
            fit="cover" />
          <Image src={bad} alt="error slot" width={160} height={120} fit="cover">
            <>图片加载失败</>
          </Image>
        </Space>
    </>
  )
}`,
};

export const lazyCodes: DemoCodes = {
  vue3: `<script setup>
import { Image } from 'yp-plus'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <YpImage
    :src="src"
    alt="lazy"
    lazy
    :width="240"
    :height="160"
    fit="cover"
    placeholder="懒加载中…"
  />
</template>`,
  vue2: `<script>
import { Image } from 'yp-ui'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
</script>

<template>
  <yp-image
    :src="src"
    alt="lazy"
    lazy
    :width="240"
    :height="160"
    fit="cover"
    placeholder="懒加载中…"
  />
</template>`,
  react: `import { Image } from 'yp-react'

export function Demo() {
  const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
  return (
    <>
      <Image
          src={src}
          alt="lazy"
          lazy
          width={240}
          height={160}
          fit="cover"
          placeholder="懒加载中…" />
    </>
  )
}`,
};

export const previewCodes: DemoCodes = {
  vue3: `<script setup>
import { Image, Space } from 'yp-plus'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
const list = [
  "https://tdesign.gtimg.com/demo/demo-image-1.png",
  "https://tdesign.gtimg.com/demo/demo-image-2.png",
  "https://tdesign.gtimg.com/demo/demo-image-3.png",
];
</script>

<template>
  <YpSpace wrap>
    <YpImage
      :src="src"
      alt="单图预览"
      preview
      :width="160"
      :height="120"
      fit="cover"
    />
    <YpImage
      :src="list[0]"
      alt="图集预览"
      preview
      :preview-src-list="list"
      :width="160"
      :height="120"
      fit="cover"
      gallery
    />
  </YpSpace>
</template>`,
  vue2: `<script>
import { Image, Space } from 'yp-ui'

const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
const list = [
  "https://tdesign.gtimg.com/demo/demo-image-1.png",
  "https://tdesign.gtimg.com/demo/demo-image-2.png",
  "https://tdesign.gtimg.com/demo/demo-image-3.png",
];
</script>

<template>
  <yp-space wrap>
    <yp-image
      :src="src"
      alt="单图预览"
      preview
      :width="160"
      :height="120"
      fit="cover"
    />
    <yp-image
      :src="list[0]"
      alt="图集预览"
      preview
      :preview-src-list="list"
      :width="160"
      :height="120"
      fit="cover"
      gallery
    />
  </yp-space>
</template>`,
  react: `import { Image, Space } from 'yp-react'

export function Demo() {
  const src = "https://tdesign.gtimg.com/demo/demo-image-1.png";
  const list = [
    "https://tdesign.gtimg.com/demo/demo-image-1.png",
    "https://tdesign.gtimg.com/demo/demo-image-2.png",
    "https://tdesign.gtimg.com/demo/demo-image-3.png",
  ];
  return (
    <>
      <Space wrap>
          <Image
            src={src}
            alt="单图预览"
            preview
            width={160}
            height={120}
            fit="cover" />
          <Image
            src={list[0]}
            alt="图集预览"
            preview
            previewSrcList={list}
            width={160}
            height={120}
            fit="cover"
            gallery />
        </Space>
    </>
  )
}`,
};
