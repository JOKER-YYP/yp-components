<script setup lang="ts"></script>

<template>
  <YpList header="操作列表" bordered>
    <YpListItem
      v-for="i in 3"
      :key="i"
      :actions="['操作一', '操作二']"
      extra="额外信息"
    >
      <YpListItemMeta
        :image="'https://tdesign.gtimg.com/demo/demo-image-1.png'"
        :title="`列表内容 ${i}`"
        description="列表内容描述列表内容描述"
      />
    </YpListItem>
  </YpList>
</template>
