<template>
  <div class="grid-demo">
    <span class="grid-demo__label"
      >水平分布：start / center / end / space-between / space-around</span
    >
    <div class="align-box">
      <YpRow justify="center">
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
      </YpRow>
    </div>
    <div class="align-box">
      <YpRow justify="space-between">
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
      </YpRow>
    </div>
    <div class="align-box">
      <YpRow justify="space-around">
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
      </YpRow>
    </div>
    <span class="grid-demo__label">垂直对齐：top / middle / bottom</span>
    <div class="align-box" style="min-height: 100px">
      <YpRow align="middle" style="min-height: 100px">
        <YpCol :span="4"><div class="grid-cell--tall">col-4</div></YpCol>
        <YpCol :span="4"><div>col-4</div></YpCol>
        <YpCol :span="4"><div>col-4</div></YpCol>
      </YpRow>
    </div>
  </div>
</template>
<script setup lang="ts">
import { Col as YpCol, Row as YpRow } from "yp-plus";
</script>
