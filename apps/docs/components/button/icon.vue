<template>
  <div class="demo-row">
    <YpButton theme="primary">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M8 3v10M3 8h10" stroke-linecap="round" />
        </svg>
      </template>
      新建
    </YpButton>
    <YpButton variant="outline">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path
            d="M8 10V3M5 5.5L8 2.5l3 3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path d="M3 12.5h10" stroke-linecap="round" />
        </svg>
      </template>
      上传文件
    </YpButton>
    <YpButton theme="primary" shape="circle">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M8 3v10M3 8h10" stroke-linecap="round" />
        </svg>
      </template>
    </YpButton>
    <YpButton variant="outline" shape="square">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5L14 14" stroke-linecap="round" />
        </svg>
      </template>
    </YpButton>
  </div>
</template>
