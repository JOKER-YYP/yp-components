<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpBadge :count="5"> <YpButton>消息</YpButton> </YpBadge>
      <YpBadge :value="12" type="primary">
        <YpButton>value/type</YpButton>
      </YpBadge>
      <YpBadge :count="120"> <YpButton>溢出 99+</YpButton> </YpBadge>
      <YpBadge :count="120" :max-count="10">
        <YpButton>maxCount=10</YpButton>
      </YpBadge>
      <YpBadge :count="0" show-zero> <YpButton>显示零</YpButton> </YpBadge>
    </div>
    <div class="demo-row">
      <YpBadge :count="8" type="success"><YpButton>success</YpButton></YpBadge>
      <YpBadge :count="8" type="warning"><YpButton>warning</YpButton></YpBadge>
      <YpBadge :count="8" type="info"><YpButton>info</YpButton></YpBadge>
      <YpBadge :count="8" color="#626aef"
        ><YpButton>自定义色</YpButton></YpBadge
      >
    </div>
  </div>
</template>
