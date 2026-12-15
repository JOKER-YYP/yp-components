<template>
  <div class="grid-demo">
    <span class="grid-demo__label">水平 gutter 为固定值</span>
    <YpRow :gutter="16">
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
    </YpRow>
    <span class="grid-demo__label">水平 gutter 为响应式</span>
    <YpRow :gutter="{ xs: 8, sm: 16, md: 24, lg: 32, xl: 32, xxl: 40 }">
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
    </YpRow>
    <span class="grid-demo__label">水平和垂直 gutter 均为固定值</span>
    <YpRow :gutter="[16, 24]">
      <YpCol v-for="i in 8" :key="i" :span="3"><div>col-3</div></YpCol>
    </YpRow>
    <span class="grid-demo__label">水平 gutter 响应式，垂直 gutter 固定值</span>
    <YpRow :gutter="[{ xs: 8, sm: 16, md: 24, lg: 32 }, 24]">
      <YpCol v-for="i in 8" :key="'rv' + i" :span="3"><div>col-3</div></YpCol>
    </YpRow>
  </div>
</template>
<script setup lang="ts">
import { Col as YpCol, Row as YpRow } from "yp-plus";
</script>
