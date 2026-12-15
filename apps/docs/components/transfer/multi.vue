<script setup lang="ts">
import { ref } from "vue"; /** 多级：长度为 N-1 的矩阵；第 0 列候选由 data 自动推导 */
const targetKeys = ref<Array<Array<string | number>>>([["b"], ["e"]]);
const dataSource = [
  { key: "a", title: "Item A" },
  { key: "b", title: "Item B" },
  { key: "c", title: "Item C" },
  { key: "d", title: "Item D" },
  { key: "e", title: "Item E" },
];
</script>

<template>
  <div>
    <YpTransfer
      v-model="targetKeys"
      :data-source="dataSource"
      :titles="['候选', '已选', '已归档']"
      :button-texts="['到右边', '到左边']"
    />
    <pre class="transfer-multi-value">{{ targetKeys }}</pre>
  </div>
</template>
<style scoped>
.transfer-multi-value {
  margin: 12px 0 0;
  padding: 10px 12px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft, #f6f6f7);
  font-size: 12px;
  line-height: 1.5;
  overflow: auto;
}
</style>
