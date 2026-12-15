import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Icon } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpIcon> <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg> </YpIcon> <YpIcon> <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8" />
    <path
      d="M16.2 16.2L20 20"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
    />
  </svg> </YpIcon>
    <YpIcon color="var(--yp-color-primary)"> <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg> </YpIcon>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  font-size: 20px;
}
</style>`,
  vue2: `<script>
import { Icon } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-icon> <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg> </yp-icon> <yp-icon> <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8" />
    <path
      d="M16.2 16.2L20 20"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
    />
  </svg> </yp-icon>
    <yp-icon color="var(--yp-color-primary)"> <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg> </yp-icon>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  font-size: 20px;
}
</style>`,
  react: `import { Icon } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Icon> <svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg> </Icon> <Icon> <svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8" />
          <path
            d="M16.2 16.2L20 20"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          />
        </svg> </Icon>
          <Icon color="var(--yp-color-primary)"> <svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg> </Icon>
        </div>
    </>
  )
}`,
};

export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Icon } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpIcon size="sm"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
    <YpIcon size="md"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
    <YpIcon size="lg"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
    <YpIcon :size="28"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
    <YpIcon size="2em"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Icon } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-icon size="sm"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
    <yp-icon size="md"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
    <yp-icon size="lg"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
    <yp-icon :size="28"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
    <yp-icon size="2em"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Icon } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Icon size="sm"><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
          <Icon size="md"><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
          <Icon size="lg"><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
          <Icon size={28}><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
          <Icon size="2em"><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
        </div>
    </>
  )
}`,
};

export const depthCodes: DemoCodes = {
  vue3: `<script setup>
import { Icon } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpIcon :size="28" :depth="1"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
    <YpIcon :size="28" :depth="2"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
    <YpIcon :size="28" :depth="3"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
    <YpIcon :size="28" :depth="4"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
    <YpIcon :size="28" :depth="5"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></YpIcon>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Icon } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-icon :size="28" :depth="1"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
    <yp-icon :size="28" :depth="2"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
    <yp-icon :size="28" :depth="3"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
    <yp-icon :size="28" :depth="4"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
    <yp-icon :size="28" :depth="5"><svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg></yp-icon>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Icon } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Icon size={28} depth={1}><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
          <Icon size={28} depth={2}><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
          <Icon size={28} depth={3}><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
          <Icon size={28} depth={4}><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
          <Icon size={28} depth={5}><svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg></Icon>
        </div>
    </>
  )
}`,
};

export const effectCodes: DemoCodes = {
  vue3: `<script setup>
import { Icon } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpIcon :size="24" spin> <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="8"
      stroke="currentColor"
      stroke-width="2"
      stroke-opacity="0.25"
    />
    <path
      d="M20 12a8 8 0 0 0-8-8"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
    />
  </svg> </YpIcon>
    <YpIcon :size="24" :rotate="45" color="var(--yp-color-warning)">
      <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg>
    </YpIcon>
    <YpIcon :size="24" :rotate="90" color="var(--yp-color-primary)">
      <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8" />
    <path
      d="M16.2 16.2L20 20"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
    />
  </svg>
    </YpIcon>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Icon } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-icon :size="24" spin> <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="8"
      stroke="currentColor"
      stroke-width="2"
      stroke-opacity="0.25"
    />
    <path
      d="M20 12a8 8 0 0 0-8-8"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
    />
  </svg> </yp-icon>
    <yp-icon :size="24" :rotate="45" color="var(--yp-color-warning)">
      <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
    />
  </svg>
    </yp-icon>
    <yp-icon :size="24" :rotate="90" color="var(--yp-color-primary)">
      <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8" />
    <path
      d="M16.2 16.2L20 20"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
    />
  </svg>
    </yp-icon>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Icon } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Icon size={24} spin> <svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="8"
            stroke="currentColor"
            stroke-width="2"
            stroke-opacity="0.25"
          />
          <path
            d="M20 12a8 8 0 0 0-8-8"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg> </Icon>
          <Icon size={24} rotate={45} color="var(--yp-color-warning)">
            <svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.77l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
          />
        </svg>
          </Icon>
          <Icon size={24} rotate={90} color="var(--yp-color-primary)">
            <svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8" />
          <path
            d="M16.2 16.2L20 20"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          />
        </svg>
          </Icon>
        </div>
    </>
  )
}`,
};

export const componentCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Icon } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpIcon :size="24" :component="StarSvg" />
    <YpIcon :size="24" color="var(--yp-color-success)" :component="SearchSvg" />
    <YpButton theme="primary">
      <YpIcon :component="SearchSvg" /> 搜索
    </YpButton>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Icon } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-icon :size="24" :component="StarSvg" />
    <yp-icon :size="24" color="var(--yp-color-success)" :component="SearchSvg" />
    <yp-button theme="primary">
      <yp-icon :component="SearchSvg" /> 搜索
    </yp-button>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Button, Icon } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Icon size={24} component={StarSvg} />
          <Icon size={24} color="var(--yp-color-success)" component={SearchSvg} />
          <Button theme="primary">
            <Icon component={SearchSvg} /> 搜索
          </Button>
        </div>
    </>
  )
}`,
};
