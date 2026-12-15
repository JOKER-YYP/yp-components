<script setup lang="ts"></script>

<template>
  <YpDescriptions title="收货地址" :column="3">
    <template #extra>
      <YpButton size="sm" variant="outline">操作</YpButton>
    </template>
    <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
    <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
    <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
    <YpDescriptionsItem label="地址"
      >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
    >
  </YpDescriptions>
</template>
