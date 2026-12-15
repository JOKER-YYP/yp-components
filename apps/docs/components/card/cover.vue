<template>
  <YpCard
    title="封面卡片"
    subtitle="Europe Street beat"
    description="www.example.com"
    hoverable
    style="max-width: 280px"
  >
    <template #cover>
      <img
        src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
        alt="cover"
        style="width: 100%; display: block"
      />
    </template>
    <template #actions>
      <YpButton class="yp-card__action" size="sm" variant="text">设置</YpButton>
      <YpButton class="yp-card__action" size="sm" variant="text">编辑</YpButton>
      <YpButton class="yp-card__action" size="sm" variant="text">更多</YpButton>
    </template>
  </YpCard>
</template>
