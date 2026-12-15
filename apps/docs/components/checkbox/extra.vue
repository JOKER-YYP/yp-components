<script setup lang="ts">
import { computed, ref } from 'vue'
const group = ref(['a', 'b'])
const cities = ['上海', '北京', '广州', '深圳']
const checkedCities = ref(['上海', '北京'])
const checkAll = computed({ get: () => checkedCities.value.length === cities.length, set: (val: boolean) => { checkedCities.value = val ? [...cities] : [] }, })
const indeterminate = computed(() => checkedCities.value.length > 0 && checkedCities.value.length < cities.length, )
</script>

<template>
  <div class="demo-col">
    <YpCheckboxGroup v-model="group">
      <YpCheckbox value="a">选项 A</YpCheckbox>
      <YpCheckbox value="b">选项 B</YpCheckbox>
      <YpCheckbox value="c">选项 C</YpCheckbox>
    </YpCheckboxGroup>
    <YpCheckboxGroup v-model="group" :options="['苹果', '香蕉', '橙子']" />
    <YpCheckboxGroup v-model="group" vertical :max="2">
      <YpCheckbox value="a">竖排 A（最多 2 项）</YpCheckbox>
      <YpCheckbox value="b">竖排 B</YpCheckbox>
      <YpCheckbox value="c">竖排 C</YpCheckbox>
    </YpCheckboxGroup>
    <div class="check-all">
      <YpCheckbox v-model="checkAll" :indeterminate="indeterminate" check-all>
        全选
      </YpCheckbox>
      <YpCheckboxGroup v-model="checkedCities">
        <YpCheckbox v-for="city in cities" :key="city" :value="city">{{
          city
        }}</YpCheckbox>
      </YpCheckboxGroup>
    </div>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
.check-all {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
