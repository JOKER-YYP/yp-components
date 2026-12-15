<template>
  <YpSkeleton style="width: 240px" animated>
    <template #template>
      <YpSkeletonItem variant="image" style="width: 240px; height: 160px" />
      <div style="padding: 14px 0 0">
        <YpSkeletonItem variant="h3" style="width: 50%" />
        <div
          style="
            display: flex;
            align-items: center;
            margin-top: 16px;
            height: 16px;
          "
        >
          <YpSkeletonItem variant="text" style="margin-right: 16px" />
          <YpSkeletonItem variant="text" style="width: 30%" />
        </div>
      </div>
    </template>
  </YpSkeleton>
</template>
