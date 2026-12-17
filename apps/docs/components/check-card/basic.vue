<script setup lang="ts">
import { ref } from 'vue'

const plan = ref<string | null>('pro')
const perms = ref<Array<string | number>>(['read', 'export'])
</script>

<template>
  <div class="demo-col">
    <h3 class="demo-h">单选套餐</h3>
    <YpCheckCardGroup v-model:value="plan">
      <YpCheckCard value="basic" title="基础版" description="适合个人试用" />
      <YpCheckCard value="pro" title="专业版" description="团队协作与导出" />
      <YpCheckCard value="ent" title="企业版" description="权限与审计" disabled />
    </YpCheckCardGroup>
    <p class="hint">当前：{{ plan ?? '未选' }}</p>

    <h3 class="demo-h">多选权限</h3>
    <YpCheckCardGroup v-model:value="perms" multiple>
      <YpCheckCard value="read" title="只读" description="查看会话与文档" />
      <YpCheckCard value="export" title="导出" description="导出长图与报告" />
      <YpCheckCard value="admin" title="管理" description="成员与计费" />
    </YpCheckCardGroup>
    <p class="hint">已选：{{ perms.join(', ') || '无' }}</p>
  </div>
</template>

<style scoped>
.demo-h {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 600;
}
.hint {
  margin: 10px 0 20px;
  color: #8b8b8b;
  font-size: 13px;
}
</style>
