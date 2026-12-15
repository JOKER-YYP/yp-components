<template>
  <YpTimeline theme="default">
    <YpTimelineItem timestamp="2018-04-15" type="primary">
      自定义节点内容 <template #footer>附加说明</template>
    </YpTimelineItem>
    <YpTimelineItem timestamp="2018-04-13" type="success" hollow>
      空心节点
    </YpTimelineItem>
    <YpTimelineItem timestamp="2018-04-11" line-type="dashed" color="#e37318">
      虚线连接 <template #dot>●</template>
    </YpTimelineItem>
  </YpTimeline>
</template>
