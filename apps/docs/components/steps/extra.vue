<script setup lang="ts">
const verticalItems = [ { title: '步骤一', description: '描述信息' }, { title: '步骤二', description: '出错了', status: 'error' as const }, { title: '步骤三', description: '待进行' },
]
const dotItems = [ { title: '已完成', description: '说明文字' }, { title: '进行中', description: '说明文字' }, { title: '未开始', description: '说明文字' },
]
</script>

<template>
  <div class="demo-steps">
    <YpSteps
      direction="vertical"
      :current="1"
      :items="verticalItems"
      style="max-width: 280px"
    />
    <YpSteps
      theme="dot"
      :current="1"
      label-placement="vertical"
      :items="dotItems"
    />
    <YpSteps
      separator="arrow"
      :current="1"
      :options="[
        { title: '选配货品' },
        { title: '确认订单' },
        { title: '支付完成' },
      ]"
    />
  </div>
</template>
<style scoped>
.demo-steps {
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 720px;
}
</style>
