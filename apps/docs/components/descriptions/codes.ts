import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Descriptions, DescriptionsItem } from 'yp-plus'
</script>

<template>
  <YpDescriptions title="收货地址" :colon="false">
    <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
    <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
    <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
    <YpDescriptionsItem label="地址"
      >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
    >
  </YpDescriptions>
</template>`,
  vue2: `<script>
import { Descriptions, DescriptionsItem } from 'yp-ui'
</script>

<template>
  <yp-descriptions title="收货地址" :colon="false">
    <yp-descriptions-item label="姓名">张三</yp-descriptions-item>
    <yp-descriptions-item label="手机号">139****0609</yp-descriptions-item>
    <yp-descriptions-item label="地区">中国腾讯总部</yp-descriptions-item>
    <yp-descriptions-item label="地址"
      >深圳市南山区企鹅岛 D1 4A 邮寄中心</yp-descriptions-item
    >
  </yp-descriptions>
</template>`,
  react: `import { Descriptions, DescriptionsItem } from 'yp-react'

export function Demo() {
  return (
    <>
      <Descriptions title="收货地址" colon={false}>
          <DescriptionsItem label="姓名">张三</DescriptionsItem>
          <DescriptionsItem label="手机号">139****0609</DescriptionsItem>
          <DescriptionsItem label="地区">中国腾讯总部</DescriptionsItem>
          <DescriptionsItem label="地址"
            >深圳市南山区企鹅岛 D1 4A 邮寄中心</DescriptionsItem
          >
        </Descriptions>
    </>
  )
}`,
};
export const configCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Descriptions, DescriptionsItem, Select, Switch } from 'yp-plus'

const bordered = ref(false)
const colon = ref(false)
const size = ref('medium')
const layout = ref('horizontal')
const itemLayout = ref('horizontal')
const sizeOptions = [ { label: 'small', value: 'small' }, { label: 'medium', value: 'medium' }, { label: 'large', value: 'large' },
]
const layoutOptions = [ { label: 'horizontal', value: 'horizontal' }, { label: 'vertical', value: 'vertical' },
]
</script>

<template>
  <div class="desc-config">
    <div class="desc-config__preview">
      <YpDescriptions
        title="收货地址"
        :bordered="bordered"
        :colon="colon"
        :size="size"
        :layout="layout"
        :item-layout="itemLayout"
        :column="2"
      >
        <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
        <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
        <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
        <YpDescriptionsItem label="地址"
          >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
        >
      </YpDescriptions>
    </div>
    <aside class="desc-config__panel">
      <div class="desc-config__panel-title">配置</div>
      <div class="desc-config__item">
        <span class="desc-config__key">bordered</span>
        <YpSwitch v-model="bordered" />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">colon</span> <YpSwitch v-model="colon" />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">size</span>
        <YpSelect
          v-model="size"
          :options="sizeOptions"
          size="small"
          style="width: 140px"
        />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">layout</span>
        <YpSelect
          v-model="layout"
          :options="layoutOptions"
          size="small"
          style="width: 140px"
        />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">itemLayout</span>
        <YpSelect
          v-model="itemLayout"
          :options="layoutOptions"
          size="small"
          style="width: 140px"
        />
      </div>
    </aside>
  </div>
</template>

<style scoped>
.desc-config {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 16px;
  align-items: start;
}
.desc-config__preview {
  min-width: 0;
  padding: 4px 8px 4px 0;
}
.desc-config__panel {
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 6px;
  padding: 12px 14px;
  background: var(--yp-color-bg-container, #fff);
}
.desc-config__panel-title {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 12px;
  color: var(--yp-color-text, rgba(0, 0, 0, 0.9));
}
.desc-config__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 32px;
  margin-bottom: 10px;
}
.desc-config__item:last-child {
  margin-bottom: 0;
}
.desc-config__key {
  flex-shrink: 0;
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 13px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
@media (max-width: 768px) {
  .desc-config {
    grid-template-columns: 1fr;
  }
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Descriptions, DescriptionsItem, Select, Switch } from 'yp-ui'

const bordered = ref(false)
const colon = ref(false)
const size = ref('medium')
const layout = ref('horizontal')
const itemLayout = ref('horizontal')
const sizeOptions = [ { label: 'small', value: 'small' }, { label: 'medium', value: 'medium' }, { label: 'large', value: 'large' },
]
const layoutOptions = [ { label: 'horizontal', value: 'horizontal' }, { label: 'vertical', value: 'vertical' },
]
</script>

<template>
  <div class="desc-config">
    <div class="desc-config__preview">
      <yp-descriptions
        title="收货地址"
        :bordered="bordered"
        :colon="colon"
        :size="size"
        :layout="layout"
        :item-layout="itemLayout"
        :column="2"
      >
        <yp-descriptions-item label="姓名">张三</yp-descriptions-item>
        <yp-descriptions-item label="手机号">139****0609</yp-descriptions-item>
        <yp-descriptions-item label="地区">中国腾讯总部</yp-descriptions-item>
        <yp-descriptions-item label="地址"
          >深圳市南山区企鹅岛 D1 4A 邮寄中心</yp-descriptions-item
        >
      </yp-descriptions>
    </div>
    <aside class="desc-config__panel">
      <div class="desc-config__panel-title">配置</div>
      <div class="desc-config__item">
        <span class="desc-config__key">bordered</span>
        <yp-switch v-model="bordered" />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">colon</span> <yp-switch v-model="colon" />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">size</span>
        <yp-select
          v-model="size"
          :options="sizeOptions"
          size="small"
          style="width: 140px"
        />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">layout</span>
        <yp-select
          v-model="layout"
          :options="layoutOptions"
          size="small"
          style="width: 140px"
        />
      </div>
      <div class="desc-config__item">
        <span class="desc-config__key">itemLayout</span>
        <yp-select
          v-model="itemLayout"
          :options="layoutOptions"
          size="small"
          style="width: 140px"
        />
      </div>
    </aside>
  </div>
</template>

<style scoped>
.desc-config {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 16px;
  align-items: start;
}
.desc-config__preview {
  min-width: 0;
  padding: 4px 8px 4px 0;
}
.desc-config__panel {
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 6px;
  padding: 12px 14px;
  background: var(--yp-color-bg-container, #fff);
}
.desc-config__panel-title {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 12px;
  color: var(--yp-color-text, rgba(0, 0, 0, 0.9));
}
.desc-config__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 32px;
  margin-bottom: 10px;
}
.desc-config__item:last-child {
  margin-bottom: 0;
}
.desc-config__key {
  flex-shrink: 0;
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 13px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
@media (max-width: 768px) {
  .desc-config {
    grid-template-columns: 1fr;
  }
}
</style>`,
  react: `import { useState } from 'react'
import { Descriptions, DescriptionsItem, Select, Switch } from 'yp-react'

export function Demo() {
  const [bordered, setBordered] = useState(false)
const [colon, setColon] = useState(false)
const [size, setSize] = useState('medium')
const [layout, setLayout] = useState('horizontal')
const [itemLayout, setItemLayout] = useState('horizontal')
const sizeOptions = [ { label: 'small', value: 'small' }, { label: 'medium', value: 'medium' }, { label: 'large', value: 'large' },
  ]
  const layoutOptions = [ { label: 'horizontal', value: 'horizontal' }, { label: 'vertical', value: 'vertical' },
  ]
  return (
    <>
      <div className="desc-config">
          <div className="desc-config__preview">
            <Descriptions
              title="收货地址"
              bordered={bordered}
              colon={colon}
              size={size}
              layout={layout}
              itemLayout={itemLayout}
              column={2}
            >
              <DescriptionsItem label="姓名">张三</DescriptionsItem>
              <DescriptionsItem label="手机号">139****0609</DescriptionsItem>
              <DescriptionsItem label="地区">中国腾讯总部</DescriptionsItem>
              <DescriptionsItem label="地址"
                >深圳市南山区企鹅岛 D1 4A 邮寄中心</DescriptionsItem
              >
            </Descriptions>
          </div>
          <aside className="desc-config__panel">
            <div className="desc-config__panel-title">配置</div>
            <div className="desc-config__item">
              <span className="desc-config__key">bordered</span>
              <Switch value={bordered} onChange={setbordered} />
            </div>
            <div className="desc-config__item">
              <span className="desc-config__key">colon</span> <Switch value={colon} onChange={setcolon} />
            </div>
            <div className="desc-config__item">
              <span className="desc-config__key">size</span>
              <Select
                value={size} onChange={setsize}
                options={sizeOptions}
                size="small"
                style={{ width: 140 }} />
            </div>
            <div className="desc-config__item">
              <span className="desc-config__key">layout</span>
              <Select
                value={layout} onChange={setlayout}
                options={layoutOptions}
                size="small"
                style={{ width: 140 }} />
            </div>
            <div className="desc-config__item">
              <span className="desc-config__key">itemLayout</span>
              <Select
                value={itemLayout} onChange={setitemLayout}
                options={layoutOptions}
                size="small"
                style={{ width: 140 }} />
            </div>
          </aside>
        </div>
    </>
  )
}`,
};
export const borderedCodes: DemoCodes = {
  vue3: `<script setup>
import { Descriptions, DescriptionsItem } from 'yp-plus'
</script>

<template>
  <YpDescriptions title="收货地址" bordered :column="3">
    <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
    <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
    <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
    <YpDescriptionsItem label="地址"
      >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
    >
  </YpDescriptions>
</template>`,
  vue2: `<script>
import { Descriptions, DescriptionsItem } from 'yp-ui'
</script>

<template>
  <yp-descriptions title="收货地址" bordered :column="3">
    <yp-descriptions-item label="姓名">张三</yp-descriptions-item>
    <yp-descriptions-item label="手机号">139****0609</yp-descriptions-item>
    <yp-descriptions-item label="地区">中国腾讯总部</yp-descriptions-item>
    <yp-descriptions-item label="地址"
      >深圳市南山区企鹅岛 D1 4A 邮寄中心</yp-descriptions-item
    >
  </yp-descriptions>
</template>`,
  react: `import { Descriptions, DescriptionsItem } from 'yp-react'

export function Demo() {
  return (
    <>
      <Descriptions title="收货地址" bordered column={3}>
          <DescriptionsItem label="姓名">张三</DescriptionsItem>
          <DescriptionsItem label="手机号">139****0609</DescriptionsItem>
          <DescriptionsItem label="地区">中国腾讯总部</DescriptionsItem>
          <DescriptionsItem label="地址"
            >深圳市南山区企鹅岛 D1 4A 邮寄中心</DescriptionsItem
          >
        </Descriptions>
    </>
  )
}`,
};
export const layoutCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Descriptions, DescriptionsItem, RadioButton, RadioGroup } from 'yp-plus'

const layout = ref('horizontal')
const itemLayout = ref('horizontal')
const firstItemSpan = ref(1)
</script>

<template>
  <div class="desc-demo">
    <div class="desc-demo__row">
      <span class="desc-demo__label">layout：</span>
      <YpRadioGroup v-model="layout" option-type="button" size="sm">
        <YpRadioButton value="horizontal">horizontal</YpRadioButton>
        <YpRadioButton value="vertical">vertical</YpRadioButton>
      </YpRadioGroup>
    </div>
    <div class="desc-demo__row">
      <span class="desc-demo__label">itemLayout：</span>
      <YpRadioGroup v-model="itemLayout" option-type="button" size="sm">
        <YpRadioButton value="horizontal">horizontal</YpRadioButton>
        <YpRadioButton value="vertical">vertical</YpRadioButton>
      </YpRadioGroup>
    </div>
    <div class="desc-demo__row">
      <span class="desc-demo__label">第一个 item 的 span：</span>
      <YpRadioGroup
        v-model="firstItemSpan"
        option-type="button"
        size="sm"
        :disabled="layout === 'vertical'"
      >
        <YpRadioButton :value="1">1</YpRadioButton>
        <YpRadioButton :value="2">2</YpRadioButton>
        <YpRadioButton :value="3">3</YpRadioButton>
      </YpRadioGroup>
      <span v-if="layout === 'vertical'" class="desc-demo__hint">
        当 layout 为 vertical 时，span 设置将失效
      </span>
    </div>
    <YpDescriptions
      title="收货地址"
      bordered
      :layout="layout"
      :item-layout="itemLayout"
      :column="3"
    >
      <YpDescriptionsItem label="姓名" :span="firstItemSpan"
        >张三</YpDescriptionsItem
      >
      <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
      <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
      <YpDescriptionsItem label="地址"
        >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
      >
    </YpDescriptions>
  </div>
</template>

<style scoped>
.desc-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.desc-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.desc-demo__label {
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 14px;
}
.desc-demo__hint {
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 12px;
}
</style>`,
  vue2: `<script>
import { Descriptions, DescriptionsItem, RadioButton, RadioGroup } from 'yp-ui'

export default {
  data() {
    return {
    layout: 'horizontal',
    itemLayout: 'horizontal',
    firstItemSpan: 1,
    }
  },
}
</script>

<template>
  <div class="desc-demo">
    <div class="desc-demo__row">
      <span class="desc-demo__label">layout：</span>
      <yp-radio-group v-model="layout" option-type="button" size="sm">
        <yp-radio-button value="horizontal">horizontal</yp-radio-button>
        <yp-radio-button value="vertical">vertical</yp-radio-button>
      </yp-radio-group>
    </div>
    <div class="desc-demo__row">
      <span class="desc-demo__label">itemLayout：</span>
      <yp-radio-group v-model="itemLayout" option-type="button" size="sm">
        <yp-radio-button value="horizontal">horizontal</yp-radio-button>
        <yp-radio-button value="vertical">vertical</yp-radio-button>
      </yp-radio-group>
    </div>
    <div class="desc-demo__row">
      <span class="desc-demo__label">第一个 item 的 span：</span>
      <yp-radio-group
        v-model="firstItemSpan"
        option-type="button"
        size="sm"
        :disabled="layout === 'vertical'"
      >
        <yp-radio-button :value="1">1</yp-radio-button>
        <yp-radio-button :value="2">2</yp-radio-button>
        <yp-radio-button :value="3">3</yp-radio-button>
      </yp-radio-group>
      <span v-if="layout === 'vertical'" class="desc-demo__hint">
        当 layout 为 vertical 时，span 设置将失效
      </span>
    </div>
    <yp-descriptions
      title="收货地址"
      bordered
      :layout="layout"
      :item-layout="itemLayout"
      :column="3"
    >
      <yp-descriptions-item label="姓名" :span="firstItemSpan"
        >张三</yp-descriptions-item
      >
      <yp-descriptions-item label="手机号">139****0609</yp-descriptions-item>
      <yp-descriptions-item label="地区">中国腾讯总部</yp-descriptions-item>
      <yp-descriptions-item label="地址"
        >深圳市南山区企鹅岛 D1 4A 邮寄中心</yp-descriptions-item
      >
    </yp-descriptions>
  </div>
</template>

<style scoped>
.desc-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.desc-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.desc-demo__label {
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 14px;
}
.desc-demo__hint {
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Descriptions, DescriptionsItem, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [layout, setLayout] = useState('horizontal')
const [itemLayout, setItemLayout] = useState('horizontal')
const [firstItemSpan, setFirstItemSpan] = useState(1)
  return (
    <>
      <div className="desc-demo">
          <div className="desc-demo__row">
            <span className="desc-demo__label">layout：</span>
            <RadioGroup value={layout} onChange={setlayout} optionType="button" size="sm">
              <RadioButton value="horizontal">horizontal</RadioButton>
              <RadioButton value="vertical">vertical</RadioButton>
            </RadioGroup>
          </div>
          <div className="desc-demo__row">
            <span className="desc-demo__label">itemLayout：</span>
            <RadioGroup value={itemLayout} onChange={setitemLayout} optionType="button" size="sm">
              <RadioButton value="horizontal">horizontal</RadioButton>
              <RadioButton value="vertical">vertical</RadioButton>
            </RadioGroup>
          </div>
          <div className="desc-demo__row">
            <span className="desc-demo__label">第一个 item 的 span：</span>
            <RadioGroup
              value={firstItemSpan} onChange={setfirstItemSpan}
              optionType="button"
              size="sm"
              disabled={layout === 'vertical'}
            >
              <RadioButton value={1}>1</RadioButton>
              <RadioButton value={2}>2</RadioButton>
              <RadioButton value={3}>3</RadioButton>
            </RadioGroup>
            <span className="desc-demo__hint">
              当 layout 为 vertical 时，span 设置将失效
            </span>
          </div>
          <Descriptions
            title="收货地址"
            bordered
            layout={layout}
            itemLayout={itemLayout}
            column={3}
          >
            <DescriptionsItem label="姓名" span={firstItemSpan}
              >张三</DescriptionsItem
            >
            <DescriptionsItem label="手机号">139****0609</DescriptionsItem>
            <DescriptionsItem label="地区">中国腾讯总部</DescriptionsItem>
            <DescriptionsItem label="地址"
              >深圳市南山区企鹅岛 D1 4A 邮寄中心</DescriptionsItem
            >
          </Descriptions>
        </div>
    </>
  )
}`,
};
export const columnCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Descriptions, DescriptionsItem, RadioButton, RadioGroup } from 'yp-plus'

const column = ref(2)
</script>

<template>
  <div class="desc-demo">
    <YpRadioGroup v-model="column" option-type="button" size="sm">
      <YpRadioButton :value="2">2</YpRadioButton>
      <YpRadioButton :value="3">3</YpRadioButton>
      <YpRadioButton :value="4">4</YpRadioButton>
    </YpRadioGroup>
    <YpDescriptions bordered :column="column">
      <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
      <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
      <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
      <YpDescriptionsItem label="地址"
        >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
      >
    </YpDescriptions>
  </div>
</template>

<style scoped>
.desc-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Descriptions, DescriptionsItem, RadioButton, RadioGroup } from 'yp-ui'

export default {
  data() {
    return {
    column: 2,
    }
  },
}
</script>

<template>
  <div class="desc-demo">
    <yp-radio-group v-model="column" option-type="button" size="sm">
      <yp-radio-button :value="2">2</yp-radio-button>
      <yp-radio-button :value="3">3</yp-radio-button>
      <yp-radio-button :value="4">4</yp-radio-button>
    </yp-radio-group>
    <yp-descriptions bordered :column="column">
      <yp-descriptions-item label="姓名">张三</yp-descriptions-item>
      <yp-descriptions-item label="手机号">139****0609</yp-descriptions-item>
      <yp-descriptions-item label="地区">中国腾讯总部</yp-descriptions-item>
      <yp-descriptions-item label="地址"
        >深圳市南山区企鹅岛 D1 4A 邮寄中心</yp-descriptions-item
      >
    </yp-descriptions>
  </div>
</template>

<style scoped>
.desc-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Descriptions, DescriptionsItem, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [column, setColumn] = useState(2)
  return (
    <>
      <div className="desc-demo">
          <RadioGroup value={column} onChange={setcolumn} optionType="button" size="sm">
            <RadioButton value={2}>2</RadioButton>
            <RadioButton value={3}>3</RadioButton>
            <RadioButton value={4}>4</RadioButton>
          </RadioGroup>
          <Descriptions bordered column={column}>
            <DescriptionsItem label="姓名">张三</DescriptionsItem>
            <DescriptionsItem label="手机号">139****0609</DescriptionsItem>
            <DescriptionsItem label="地区">中国腾讯总部</DescriptionsItem>
            <DescriptionsItem label="地址"
              >深圳市南山区企鹅岛 D1 4A 邮寄中心</DescriptionsItem
            >
          </Descriptions>
        </div>
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Descriptions, DescriptionsItem, RadioButton, RadioGroup } from 'yp-plus'

const size = ref('medium')
</script>

<template>
  <div class="desc-demo">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <YpDescriptions title="收货地址" bordered :size="size" :column="3">
      <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
      <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
      <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
      <YpDescriptionsItem label="地址"
        >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
      >
    </YpDescriptions>
  </div>
</template>

<style scoped>
.desc-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Descriptions, DescriptionsItem, RadioButton, RadioGroup } from 'yp-ui'

export default {
  data() {
    return {
    size: 'medium',
    }
  },
}
</script>

<template>
  <div class="desc-demo">
    <yp-radio-group v-model="size" option-type="button" size="sm">
      <yp-radio-button value="small">small</yp-radio-button>
      <yp-radio-button value="medium">medium</yp-radio-button>
      <yp-radio-button value="large">large</yp-radio-button>
    </yp-radio-group>
    <yp-descriptions title="收货地址" bordered :size="size" :column="3">
      <yp-descriptions-item label="姓名">张三</yp-descriptions-item>
      <yp-descriptions-item label="手机号">139****0609</yp-descriptions-item>
      <yp-descriptions-item label="地区">中国腾讯总部</yp-descriptions-item>
      <yp-descriptions-item label="地址"
        >深圳市南山区企鹅岛 D1 4A 邮寄中心</yp-descriptions-item
      >
    </yp-descriptions>
  </div>
</template>

<style scoped>
.desc-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Descriptions, DescriptionsItem, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [size, setSize] = useState('medium')
  return (
    <>
      <div className="desc-demo">
          <RadioGroup value={size} onChange={setsize} optionType="button" size="sm">
            <RadioButton value="small">small</RadioButton>
            <RadioButton value="medium">medium</RadioButton>
            <RadioButton value="large">large</RadioButton>
          </RadioGroup>
          <Descriptions title="收货地址" bordered size={size} column={3}>
            <DescriptionsItem label="姓名">张三</DescriptionsItem>
            <DescriptionsItem label="手机号">139****0609</DescriptionsItem>
            <DescriptionsItem label="地区">中国腾讯总部</DescriptionsItem>
            <DescriptionsItem label="地址"
              >深圳市南山区企鹅岛 D1 4A 邮寄中心</DescriptionsItem
            >
          </Descriptions>
        </div>
    </>
  )
}`,
};
export const colonCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Checkbox, Descriptions, DescriptionsItem } from 'yp-plus'

const colon = ref(true)
</script>

<template>
  <div class="desc-demo">
    <YpCheckbox v-model="colon">显示冒号</YpCheckbox>
    <YpDescriptions title="收货地址" :colon="colon" :column="3">
      <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
      <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
      <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
      <YpDescriptionsItem label="地址"
        >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
      >
    </YpDescriptions>
  </div>
</template>

<style scoped>
.desc-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Checkbox, Descriptions, DescriptionsItem } from 'yp-ui'

export default {
  data() {
    return {
    colon: true,
    }
  },
}
</script>

<template>
  <div class="desc-demo">
    <yp-checkbox v-model="colon">显示冒号</yp-checkbox>
    <yp-descriptions title="收货地址" :colon="colon" :column="3">
      <yp-descriptions-item label="姓名">张三</yp-descriptions-item>
      <yp-descriptions-item label="手机号">139****0609</yp-descriptions-item>
      <yp-descriptions-item label="地区">中国腾讯总部</yp-descriptions-item>
      <yp-descriptions-item label="地址"
        >深圳市南山区企鹅岛 D1 4A 邮寄中心</yp-descriptions-item
      >
    </yp-descriptions>
  </div>
</template>

<style scoped>
.desc-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Checkbox, Descriptions, DescriptionsItem } from 'yp-react'

export function Demo() {
  const [colon, setColon] = useState(true)
  return (
    <>
      <div className="desc-demo">
          <Checkbox value={colon} onChange={setcolon}>显示冒号</Checkbox>
          <Descriptions title="收货地址" colon={colon} column={3}>
            <DescriptionsItem label="姓名">张三</DescriptionsItem>
            <DescriptionsItem label="手机号">139****0609</DescriptionsItem>
            <DescriptionsItem label="地区">中国腾讯总部</DescriptionsItem>
            <DescriptionsItem label="地址"
              >深圳市南山区企鹅岛 D1 4A 邮寄中心</DescriptionsItem
            >
          </Descriptions>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Descriptions, DescriptionsItem } from 'yp-plus'
</script>

<template>
  <YpDescriptions title="收货地址" :column="3">
    <template #extra>
      <YpButton size= "sm"
variant="outline">操作</YpButton>
    </template>
    <YpDescriptionsItem label="姓名">张三</YpDescriptionsItem>
    <YpDescriptionsItem label="手机号">139****0609</YpDescriptionsItem>
    <YpDescriptionsItem label="地区">中国腾讯总部</YpDescriptionsItem>
    <YpDescriptionsItem label="地址"
      >深圳市南山区企鹅岛 D1 4A 邮寄中心</YpDescriptionsItem
    >
  </YpDescriptions>
</template>`,
  vue2: `<script>
import { Button, Descriptions, DescriptionsItem } from 'yp-ui'
</script>

<template>
  <yp-descriptions title="收货地址" :column="3">
    <template #extra>
      <yp-button size= "sm"
variant="outline">操作</yp-button>
    </template>
    <yp-descriptions-item label="姓名">张三</yp-descriptions-item>
    <yp-descriptions-item label="手机号">139****0609</yp-descriptions-item>
    <yp-descriptions-item label="地区">中国腾讯总部</yp-descriptions-item>
    <yp-descriptions-item label="地址"
      >深圳市南山区企鹅岛 D1 4A 邮寄中心</yp-descriptions-item
    >
  </yp-descriptions>
</template>`,
  react: `import { Button, Descriptions, DescriptionsItem } from 'yp-react'

export function Demo() {
  return (
    <>
      <Descriptions title="收货地址" column={3}>
          <>
            <Button size= "sm"
variant="outline">操作</Button>
          </>
          <DescriptionsItem label="姓名">张三</DescriptionsItem>
          <DescriptionsItem label="手机号">139****0609</DescriptionsItem>
          <DescriptionsItem label="地区">中国腾讯总部</DescriptionsItem>
          <DescriptionsItem label="地址"
            >深圳市南山区企鹅岛 D1 4A 邮寄中心</DescriptionsItem
          >
        </Descriptions>
    </>
  )
}`,
};
export const itemCodes: DemoCodes = {
  vue3: `<script setup>
import { Descriptions } from 'yp-plus'

const items = [
  { label: "姓名", content: "张三" },
  { label: "手机号", content: "139****0609" },
  { label: "地区", content: "中国腾讯总部" },
  { label: "地址", content: "深圳市南山区企鹅岛 D1 4A 邮寄中心", span: 2 },
];
</script>

<template>
  <YpDescriptions title="items 配置" bordered :column="3" :items="items" />
</template>`,
  vue2: `<script>
import { Descriptions } from 'yp-ui'

const items = [
  { label: "姓名", content: "张三" },
  { label: "手机号", content: "139****0609" },
  { label: "地区", content: "中国腾讯总部" },
  { label: "地址", content: "深圳市南山区企鹅岛 D1 4A 邮寄中心", span: 2 },
];
</script>

<template>
  <yp-descriptions title="items 配置" bordered :column="3" :items="items" />
</template>`,
  react: `import { Descriptions } from 'yp-react'

export function Demo() {
  const items = [
    { label: "姓名", content: "张三" },
    { label: "手机号", content: "139****0609" },
    { label: "地区", content: "中国腾讯总部" },
    { label: "地址", content: "深圳市南山区企鹅岛 D1 4A 邮寄中心", span: 2 },
  ];
  return (
    <>
      <Descriptions title="items 配置" bordered column={3} items={items} />
    </>
  )
}`,
};
