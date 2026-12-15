<script setup lang="ts">
import { ref } from "vue";
const affixed = ref(false);
</script>

<template>
  <div class="demo-affix-cb">
    <YpAffix
      :offset-top="120"
      @change="(v) => (affixed = v)"
      @fixed-change="(_v, ctx) => console.log('fixed-change', ctx)"
    >
      <YpButton :type="affixed ? 'success' : 'primary'">
        {{ affixed ? "已固定" : "滚动至距顶 120px 固定" }}
      </YpButton>
    </YpAffix>
  </div>
</template>
<style scoped>
.demo-affix-cb {
  min-height: 80px;
}
</style>
