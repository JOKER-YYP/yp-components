<script setup lang="ts">
import { ref } from "vue";
const active = ref("1");
const pos = ref<"top" | "right" | "bottom" | "left">("left");
</script>

<template>
  <div class="demo-col">
    <YpSpace>
      <YpButton
        v-for="p in ['top', 'right', 'bottom', 'left'] as const"
        :key="p"
        size="sm"
        :variant="pos === p ? 'base' : 'outline'"
        @click="pos = p"
      >
        {{ p }}
      </YpButton>
    </YpSpace>
    <YpTabs v-model="active" :tab-position="pos" style="min-height: 160px">
      <YpTabPane tab-key="1" label="用户">User</YpTabPane>
      <YpTabPane tab-key="2" label="配置">Config</YpTabPane>
      <YpTabPane tab-key="3" label="角色">Role</YpTabPane>
    </YpTabs>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
