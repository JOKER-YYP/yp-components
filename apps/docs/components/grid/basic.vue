<template>
  <!-- 图二：以 12 份示意（底层仍为 24 栅格，span = 单位 × 2） -->
  <div class="grid-demo">
    <YpRow>
      <YpCol v-for="i in 12" :key="'a' + i" :span="2"><div>1</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol v-for="i in 6" :key="'b' + i" :span="4"><div>2</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol v-for="i in 4" :key="'c' + i" :span="6"><div>3</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol v-for="i in 3" :key="'d' + i" :span="8"><div>4</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol v-for="i in 2" :key="'e' + i" :span="12"><div>6</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :span="24"><div>12</div></YpCol>
    </YpRow>
  </div>
</template>
<script setup lang="ts">
import { Col as YpCol, Row as YpRow } from "yp-plus";
</script>
