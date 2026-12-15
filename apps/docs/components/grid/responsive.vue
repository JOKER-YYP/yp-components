<template>
  <div class="grid-demo">
    <span class="grid-demo__label">宽度响应式</span>
    <YpRow>
      <YpCol :xs="2" :sm="4" :md="6" :lg="8" :xl="10"><div>Col</div></YpCol>
      <YpCol :xs="10" :sm="8" :md="6" :lg="4" :xl="2"><div>Col</div></YpCol>
    </YpRow>
    <span class="grid-demo__label"
      >其他属性响应式（span / offset / order / pull / push）</span
    >
    <YpRow>
      <YpCol
        :xs="{ offset: 0, span: 3 }"
        :sm="{ offset: 2, span: 3 }"
        :md="{ offset: 4, span: 3 }"
        :lg="{ offset: 6, span: 3 }"
        :xl="{ offset: 8, span: 3 }"
      >
        <div>Col</div>
      </YpCol>
    </YpRow>
  </div>
</template>
<script setup lang="ts">
import { Col as YpCol, Row as YpRow } from "yp-plus";
</script>
