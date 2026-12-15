<template>
  <div class="grid-demo">
    <span class="grid-demo__label">flex 为数字 / auto / 固定宽度</span>
    <YpRow>
      <YpCol flex="100px"><div>100px</div></YpCol>
      <YpCol flex="auto"><div>auto</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :flex="2"><div>2 / 5</div></YpCol>
      <YpCol :flex="3"><div>3 / 5</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol flex="1 1 200px"><div>1 1 200px</div></YpCol>
      <YpCol flex="0 1 300px"><div>0 1 300px</div></YpCol>
    </YpRow>
  </div>
</template>
<script setup lang="ts">
import { Col as YpCol, Row as YpRow } from "yp-plus";
</script>
