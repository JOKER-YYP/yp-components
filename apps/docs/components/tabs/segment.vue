<script setup lang="ts">
import { ref } from "vue";
const active = ref("1");
</script>

<template>
  <div class="demo-segment">
    <h3 class="demo-segment__title">五美金的礼品卡</h3>
    <YpTabs v-model="active" type="segment" animated>
      <YpTabPane tab-key="1" label="第一章">
        听说亚马逊公司有个叫 Jeff
        的人，他是个软件工程师，正在家办公，突然接到电话说公司有个 SEV 2
        级别的服务故障。他急忙打开电脑，发现自己负责的服务挂了。
      </YpTabPane>
      <YpTabPane tab-key="2" label="第二章">
        Jeff
        一边排查日志一边联系同事，最终在一个配置变更里找到了问题根因，并快速回滚恢复了服务。
      </YpTabPane>
      <YpTabPane tab-key="3" label="第三章">
        故障恢复后，团队复盘了发布流程，补上了灰度与告警，Jeff
        也终于可以安心喝完那杯已经凉掉的咖啡。
      </YpTabPane>
    </YpTabs>
  </div>
</template>
<style scoped>
.demo-segment {
  max-width: 560px;
}
.demo-segment__title {
  margin: 0 0 16px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
}
</style>
