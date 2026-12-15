<script setup lang="ts">
import { ref } from "vue";
const active = ref("1");
</script>

<template>
  <div class="demo-col">
    <YpTabs v-model="active" size="small">
      <YpTabPane tab-key="1" label="Small">小尺寸</YpTabPane>
      <YpTabPane tab-key="2" label="面板">内容</YpTabPane>
    </YpTabs>
    <YpTabs v-model="active" size="medium" stretch>
      <YpTabPane tab-key="1" label="Medium + stretch"
        >均分宽度（EP stretch）</YpTabPane
      >
      <YpTabPane tab-key="2" label="面板二">内容</YpTabPane>
    </YpTabs>
    <YpTabs v-model="active" size="large" animated>
      <YpTabPane tab-key="1" label="Large">大尺寸 + animated</YpTabPane>
      <YpTabPane tab-key="2" label="面板二">内容</YpTabPane>
    </YpTabs>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>
