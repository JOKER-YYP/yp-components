<template>
  <div class="grid-demo">
    <YpRow>
      <YpCol :span="4"><div>col-4</div></YpCol>
      <YpCol :span="4" :offset="4"><div>col-4 col-offset-4</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :span="3" :offset="3"><div>col-3 col-offset-3</div></YpCol>
      <YpCol :span="3" :offset="3"><div>col-3 col-offset-3</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :span="6" :offset="3"><div>col-6 col-offset-3</div></YpCol>
    </YpRow>
  </div>
</template>
<script setup lang="ts">
import { Col as YpCol, Row as YpRow } from "yp-plus";
</script>
