<template>
  <div class="grid-demo">
    <span class="grid-demo__label">通过 order / push / pull 调整视觉顺序</span>
    <YpRow>
      <YpCol :span="3" :order="4"><div>1 order-4</div></YpCol>
      <YpCol :span="3" :order="3"><div>2 order-3</div></YpCol>
      <YpCol :span="3" :order="2"><div>3 order-2</div></YpCol>
      <YpCol :span="3" :order="1"><div>4 order-1</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :span="9" :push="3"><div>col-9 push-3</div></YpCol>
      <YpCol :span="3" :pull="9"><div>col-3 pull-9</div></YpCol>
    </YpRow>
  </div>
</template>
<script setup lang="ts">
import { Col as YpCol, Row as YpRow } from "yp-plus";
</script>
