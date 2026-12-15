<script setup lang="ts">
import { ref } from 'vue'

const asyncLoading = ref<'load-more' | 'loading'>('load-more')
const items = ref([
  { key: 1, title: '列表内容一', description: '异步加载' },
  { key: 2, title: '列表内容二', description: '异步加载' },
])

function onLoadMore() {
  asyncLoading.value = 'loading'
  window.setTimeout(() => {
    const start = items.value.length
    items.value.push(
      {
        key: start + 1,
        title: `列表内容 ${start + 1}`,
        description: '新加载的数据',
      },
      {
        key: start + 2,
        title: `列表内容 ${start + 2}`,
        description: '新加载的数据',
      },
    )
    asyncLoading.value = 'load-more'
  }, 800)
}
</script>

<template>
  <YpList
    header="加载更多"
    bordered
    :data-source="items"
    :async-loading="asyncLoading"
    @load-more="onLoadMore"
  />
</template>
