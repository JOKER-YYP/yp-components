<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpBadge dot> <YpButton>dot</YpButton> </YpBadge>
      <YpBadge is-dot type="primary"> <YpButton>is-dot</YpButton> </YpBadge>
      <YpBadge :count="5" processing> <YpButton>processing</YpButton> </YpBadge>
      <YpBadge :count="5" size="small"> <YpButton>small</YpButton> </YpBadge>
      <YpBadge :count="5" shape="round"> <YpButton>round</YpButton> </YpBadge>
      <YpBadge :count="5" :offset="[10, 5]">
        <YpButton>offset</YpButton>
      </YpBadge>
      <YpBadge :count="5" :show="false"> <YpButton>隐藏</YpButton> </YpBadge>
    </div>
    <div class="demo-row">
      <YpBadge status="success" text="成功" />
      <YpBadge status="processing" text="进行中" />
      <YpBadge status="default" text="默认" />
      <YpBadge status="error" text="失败" />
      <YpBadge status="warning" text="警告" />
    </div>
  </div>
</template>
