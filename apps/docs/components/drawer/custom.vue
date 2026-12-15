<template>
  <div class="demo-row">
    <YpButton @click="slotOpen = true">插槽自定义头尾</YpButton>
    <YpButton @click="propOpen = true">默认 footer + 文案</YpButton>
    <YpButton @click="noHeader = true">无头部</YpButton>
    <YpDrawer v-model="slotOpen" :closable="true">
      <template #header> <div>自定义头部</div> </template>
      <p>抽屉的内容</p>
      <template #footer>
        <YpButton @click="slotOpen = false">取消</YpButton>
        <YpButton theme="primary" @click="slotOpen = false">确定</YpButton>
      </template>
    </YpDrawer>
    <YpDrawer
      v-model="propOpen"
      title="抽屉标题"
      :footer="true"
      ok-text="确认"
      cancel-text="取消"
      :closable="true"
      @ok="propOpen = false"
      @cancel="propOpen = false"
    >
      <p>通过 okText / cancelText 自定义按钮文案。</p>
    </YpDrawer>
    <YpDrawer
      v-model="noHeader"
      :with-header="false"
      :footer="true"
      @ok="noHeader = false"
      @cancel="noHeader = false"
    >
      <p>withHeader=false 时不展示头部区域。</p>
    </YpDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const slotOpen = ref(false);
const propOpen = ref(false);
const noHeader = ref(false);
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
