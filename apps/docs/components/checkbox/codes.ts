import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Checkbox } from 'yp-plus'

const checked = ref(true)
const custom = ref('yes')
</script>

<template>
  <div class="demo-col">
    <YpCheckbox v-model="checked">同意协议</YpCheckbox>
    <YpCheckbox v-model="checked" size="sm">小尺寸</YpCheckbox>
    <YpCheckbox v-model="checked" size="lg">大尺寸</YpCheckbox>
    <YpCheckbox v-model="checked" border>带边框</YpCheckbox>
    <YpCheckbox disabled>禁用未选</YpCheckbox>
    <YpCheckbox :model-value="true" disabled>禁用已选</YpCheckbox>
    <YpCheckbox v-model="custom" true-value="yes" false-value="no">
      自定义选中值：{{ custom }}
    </YpCheckbox>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Checkbox } from 'yp-ui'

export default {
  data() {
    return {
    checked: true)
const custom = ref('yes',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-checkbox v-model="checked">同意协议</yp-checkbox>
    <yp-checkbox v-model="checked" size="sm">小尺寸</yp-checkbox>
    <yp-checkbox v-model="checked" size="lg">大尺寸</yp-checkbox>
    <yp-checkbox v-model="checked" border>带边框</yp-checkbox>
    <yp-checkbox disabled>禁用未选</yp-checkbox>
    <yp-checkbox :model-value="true" disabled>禁用已选</yp-checkbox>
    <yp-checkbox v-model="custom" true-value="yes" false-value="no">
      自定义选中值：{{ custom }}
    </yp-checkbox>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Checkbox } from 'yp-react'

export function Demo() {
  const [checked, setChecked] = useState(true)
const [custom, setCustom] = useState('yes')
  return (
    <>
      <div className="demo-col">
          <Checkbox value={checked} onChange={setchecked}>同意协议</Checkbox>
          <Checkbox value={checked} onChange={setchecked} size="sm">小尺寸</Checkbox>
          <Checkbox value={checked} onChange={setchecked} size="lg">大尺寸</Checkbox>
          <Checkbox value={checked} onChange={setchecked} border>带边框</Checkbox>
          <Checkbox disabled>禁用未选</Checkbox>
          <Checkbox modelValue={true} disabled>禁用已选</Checkbox>
          <Checkbox value={custom} onChange={setcustom} trueValue="yes" falseValue="no">
            自定义选中值：{{ custom }}
          </Checkbox>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, computed } from 'vue'
import { Checkbox, CheckboxGroup } from 'yp-plus'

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
</style>`,
  vue2: `<script>
import { Checkbox, CheckboxGroup } from 'yp-ui'

export default {
  data() {
    return {
    group: ['a', 'b'])
const cities = ['上海', '北京', '广州', '深圳']
const checkedCities = ref(['上海', '北京'])
const checkAll = computed({ get: () => checkedCities.value.length === cities.length, set: (val: boolean) => { checkedCities.value = val ? [...cities] : [] }, })
const indeterminate = computed(() => checkedCities.value.length > 0 && checkedCities.value.length < cities.length,,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-checkbox-group v-model="group">
      <yp-checkbox value="a">选项 A</yp-checkbox>
      <yp-checkbox value="b">选项 B</yp-checkbox>
      <yp-checkbox value="c">选项 C</yp-checkbox>
    </yp-checkbox-group>
    <yp-checkbox-group v-model="group" :options="['苹果', '香蕉', '橙子']" />
    <yp-checkbox-group v-model="group" vertical :max="2">
      <yp-checkbox value="a">竖排 A（最多 2 项）</yp-checkbox>
      <yp-checkbox value="b">竖排 B</yp-checkbox>
      <yp-checkbox value="c">竖排 C</yp-checkbox>
    </yp-checkbox-group>
    <div class="check-all">
      <yp-checkbox v-model="checkAll" :indeterminate="indeterminate" check-all>
        全选
      </yp-checkbox>
      <yp-checkbox-group v-model="checkedCities">
        <yp-checkbox v-for="city in cities" :key="city" :value="city">{{
          city
        }}</yp-checkbox>
      </yp-checkbox-group>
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
</style>`,
  react: `import { useState } from 'react'
import { Checkbox, CheckboxGroup } from 'yp-react'

export function Demo() {
  const [group, setGroup] = useState(['a', 'b'])
const [checkedCities, setCheckedCities] = useState(['上海', '北京'])
const cities = ['上海', '北京', '广州', '深圳']
const checkAll = computed({ get: () => checkedCities.value.length === cities.length, set: (val: boolean) => { checkedCities.value = val ? [...cities] : [] }, })
const indeterminate = computed(() => checkedCities.value.length > 0 && checkedCities.value.length < cities.length, )
  return (
    <>
      <div className="demo-col">
          <CheckboxGroup value={group} onChange={setgroup}>
            <Checkbox value="a">选项 A</Checkbox>
            <Checkbox value="b">选项 B</Checkbox>
            <Checkbox value="c">选项 C</Checkbox>
          </CheckboxGroup>
          <CheckboxGroup value={group} onChange={setgroup} options={['苹果', '香蕉', '橙子']} />
          <CheckboxGroup value={group} onChange={setgroup} vertical max={2}>
            <Checkbox value="a">竖排 A（最多 2 项）</Checkbox>
            <Checkbox value="b">竖排 B</Checkbox>
            <Checkbox value="c">竖排 C</Checkbox>
          </CheckboxGroup>
          <div className="check-all">
            <Checkbox value={checkAll} onChange={setcheckAll} indeterminate={indeterminate} check-all>
              全选
            </Checkbox>
            <CheckboxGroup value={checkedCities} onChange={setcheckedCities}>
              <Checkbox vFor="city in cities" key={city} value={city}>{{
                city
              }}</Checkbox>
            </CheckboxGroup>
          </div>
        </div>
    </>
  )
}`,
};
