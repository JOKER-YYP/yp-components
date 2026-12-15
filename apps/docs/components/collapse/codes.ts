import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Collapse, CollapsePanel, Space, Tag } from 'yp-plus'

const current = ref(['0'])
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <div class="collapse-demo">
    <YpCollapse v-model="current">
      <YpCollapsePanel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="1" header="设置默认展开项">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="2" header="自定义折叠面板内容">
        <YpSpace>
          <YpTag>Vue</YpTag> <YpTag>React</YpTag>
          <YpTag theme="primary">YP UI</YpTag>
        </YpSpace>
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="3" header="嵌套折叠面板">
        <YpCollapse default-expand-all>
          <YpCollapsePanel panel-key="3-1" header="子面板 1"
            >这是子面板 1</YpCollapsePanel
          >
          <YpCollapsePanel panel-key="3-2" header="子面板 2"
            >这是子面板 2</YpCollapsePanel
          >
          <YpCollapsePanel panel-key="3-3" header="子面板 3"
            >这是子面板 3</YpCollapsePanel
          >
        </YpCollapse>
      </YpCollapsePanel>
    </YpCollapse>
    <p class="collapse-demo__status">当前展开项：{{ current }}</p>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.collapse-demo__status {
  margin: 0;
  color: var(--yp-color-text-secondary);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Collapse, CollapsePanel, Space, Tag } from 'yp-ui'

const current = ref(['0'])
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <div class="collapse-demo">
    <yp-collapse v-model="current">
      <yp-collapse-panel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="1" header="设置默认展开项">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="2" header="自定义折叠面板内容">
        <yp-space>
          <yp-tag>Vue</yp-tag> <yp-tag>React</yp-tag>
          <yp-tag theme="primary">YP UI</yp-tag>
        </yp-space>
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="3" header="嵌套折叠面板">
        <yp-collapse default-expand-all>
          <yp-collapse-panel panel-key="3-1" header="子面板 1"
            >这是子面板 1</yp-collapse-panel
          >
          <yp-collapse-panel panel-key="3-2" header="子面板 2"
            >这是子面板 2</yp-collapse-panel
          >
          <yp-collapse-panel panel-key="3-3" header="子面板 3"
            >这是子面板 3</yp-collapse-panel
          >
        </yp-collapse>
      </yp-collapse-panel>
    </yp-collapse>
    <p class="collapse-demo__status">当前展开项：{{ current }}</p>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.collapse-demo__status {
  margin: 0;
  color: var(--yp-color-text-secondary);
  font-size: 13px;
}
</style>`,
  react: `import { useState } from 'react'
import { Collapse, CollapsePanel, Space, Tag } from 'yp-react'

export function Demo() {
  const [current, setCurrent] = useState(['0'])
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
  return (
    <>
      <div className="collapse-demo">
          <Collapse value={current} onChange={setcurrent}>
            <CollapsePanel panelKey="0" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="1" header="设置默认展开项">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="2" header="自定义折叠面板内容">
              <Space>
                <Tag>Vue</Tag> <Tag>React</Tag>
                <Tag theme="primary">YP UI</Tag>
              </Space>
            </CollapsePanel>
            <CollapsePanel panelKey="3" header="嵌套折叠面板">
              <Collapse default-expand-all>
                <CollapsePanel panelKey="3-1" header="子面板 1"
                  >这是子面板 1</CollapsePanel
                >
                <CollapsePanel panelKey="3-2" header="子面板 2"
                  >这是子面板 2</CollapsePanel
                >
                <CollapsePanel panelKey="3-3" header="子面板 3"
                  >这是子面板 3</CollapsePanel
                >
              </Collapse>
            </CollapsePanel>
          </Collapse>
          <p className="collapse-demo__status">当前展开项：{{ current }}</p>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Collapse, CollapsePanel } from 'yp-plus'

const current = ref('0')
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <div class="collapse-demo">
    <YpCollapse v-model="current" expand-mutex>
      <YpCollapsePanel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="1">
        <template #header>这是一个折叠标题</template> {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="2" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="3" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
    </YpCollapse>
    <p class="collapse-demo__status">当前展开项：{{ current }}</p>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.collapse-demo__status {
  margin: 0;
  color: var(--yp-color-text-secondary);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Collapse, CollapsePanel } from 'yp-ui'

const current = ref('0')
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <div class="collapse-demo">
    <yp-collapse v-model="current" expand-mutex>
      <yp-collapse-panel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="1">
        <template #header>这是一个折叠标题</template> {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="2" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="3" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
    </yp-collapse>
    <p class="collapse-demo__status">当前展开项：{{ current }}</p>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.collapse-demo__status {
  margin: 0;
  color: var(--yp-color-text-secondary);
  font-size: 13px;
}
</style>`,
  react: `import { useState } from 'react'
import { Collapse, CollapsePanel } from 'yp-react'

export function Demo() {
  const [current, setCurrent] = useState('0')
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
  return (
    <>
      <div className="collapse-demo">
          <Collapse value={current} onChange={setcurrent} expand-mutex>
            <CollapsePanel panelKey="0" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="1">
              <>这是一个折叠标题</> {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="2" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="3" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
          </Collapse>
          <p className="collapse-demo__status">当前展开项：{{ current }}</p>
        </div>
    </>
  )
}`,
};
export const iconRightCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Checkbox, Collapse, CollapsePanel, Radio, RadioGroup, Space } from 'yp-plus'

const placement = ref('left')
const onlyIcon = ref(false)
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <div class="collapse-demo">
    <YpCollapse
      :expand-icon-placement="placement"
      :expand-on-row-click="!onlyIcon"
      :default-active-key="['0']"
    >
      <YpCollapsePanel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="1" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="2" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
    </YpCollapse>
    <YpSpace align="center" wrap>
      <YpRadioGroup v-model="placement">
        <YpRadio value="left">图标在左</YpRadio>
        <YpRadio value="right">图标在右</YpRadio>
      </YpRadioGroup>
      <YpCheckbox v-model="onlyIcon">仅图标响应点击</YpCheckbox>
    </YpSpace>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Checkbox, Collapse, CollapsePanel, Radio, RadioGroup, Space } from 'yp-ui'

const placement = ref('left')
const onlyIcon = ref(false)
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <div class="collapse-demo">
    <yp-collapse
      :expand-icon-placement="placement"
      :expand-on-row-click="!onlyIcon"
      :default-active-key="['0']"
    >
      <yp-collapse-panel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="1" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="2" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
    </yp-collapse>
    <yp-space align="center" wrap>
      <yp-radio-group v-model="placement">
        <yp-radio value="left">图标在左</yp-radio>
        <yp-radio value="right">图标在右</yp-radio>
      </yp-radio-group>
      <yp-checkbox v-model="onlyIcon">仅图标响应点击</yp-checkbox>
    </yp-space>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { Checkbox, Collapse, CollapsePanel, Radio, RadioGroup, Space } from 'yp-react'

export function Demo() {
  const [placement, setPlacement] = useState('left')
const [onlyIcon, setOnlyIcon] = useState(false)
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
  return (
    <>
      <div className="collapse-demo">
          <Collapse
            expandIconPlacement={placement}
            expandOnRowClick={!onlyIcon}
            defaultActiveKey={['0']}
          >
            <CollapsePanel panelKey="0" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="1" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="2" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
          </Collapse>
          <Space align="center" wrap>
            <RadioGroup value={placement} onChange={setplacement}>
              <Radio value="left">图标在左</Radio>
              <Radio value="right">图标在右</Radio>
            </RadioGroup>
            <Checkbox value={onlyIcon} onChange={setonlyIcon}>仅图标响应点击</Checkbox>
          </Space>
        </div>
    </>
  )
}`,
};
export const operationsCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Checkbox, Collapse, CollapsePanel, Space } from 'yp-plus'

const disable0 = ref(false)
const disable1 = ref(true)
const disable2 = ref(false)
const disable3 = ref(true)
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <YpCollapse :default-active-key="['0']">
    <YpCollapsePanel
      panel-key="0"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable0"
    >
      <template #extra>
        <YpSpace size="small" align="center">
          <YpCheckbox v-model="disable0" @click.stop>禁用</YpCheckbox>
          <YpButton size="small" @click.stop>操作</YpButton>
        </YpSpace>
      </template>
      {{ panelText }}
    </YpCollapsePanel>
    <YpCollapsePanel
      panel-key="1"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable1"
    >
      <template #extra>
        <YpSpace size="small" align="center">
          <YpCheckbox v-model="disable1" @click.stop>禁用</YpCheckbox>
          <YpButton size="small" @click.stop>操作</YpButton>
        </YpSpace>
      </template>
      {{ panelText }}
    </YpCollapsePanel>
    <YpCollapsePanel
      panel-key="2"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable2"
    >
      <template #extra>
        <YpSpace size="small" align="center">
          <YpCheckbox v-model="disable2" @click.stop>禁用</YpCheckbox>
          <YpButton size="small" @click.stop>操作</YpButton>
        </YpSpace>
      </template>
      {{ panelText }}
    </YpCollapsePanel>
    <YpCollapsePanel
      panel-key="3"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable3"
    >
      <template #extra>
        <YpSpace size="small" align="center">
          <YpCheckbox v-model="disable3" @click.stop>禁用</YpCheckbox>
          <YpButton size="small" @click.stop>操作</YpButton>
        </YpSpace>
      </template>
      {{ panelText }}
    </YpCollapsePanel>
  </YpCollapse>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Checkbox, Collapse, CollapsePanel, Space } from 'yp-ui'

const disable0 = ref(false)
const disable1 = ref(true)
const disable2 = ref(false)
const disable3 = ref(true)
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <yp-collapse :default-active-key="['0']">
    <yp-collapse-panel
      panel-key="0"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable0"
    >
      <template #extra>
        <yp-space size="small" align="center">
          <yp-checkbox v-model="disable0" @click.stop>禁用</yp-checkbox>
          <yp-button size="small" @click.stop>操作</yp-button>
        </yp-space>
      </template>
      {{ panelText }}
    </yp-collapse-panel>
    <yp-collapse-panel
      panel-key="1"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable1"
    >
      <template #extra>
        <yp-space size="small" align="center">
          <yp-checkbox v-model="disable1" @click.stop>禁用</yp-checkbox>
          <yp-button size="small" @click.stop>操作</yp-button>
        </yp-space>
      </template>
      {{ panelText }}
    </yp-collapse-panel>
    <yp-collapse-panel
      panel-key="2"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable2"
    >
      <template #extra>
        <yp-space size="small" align="center">
          <yp-checkbox v-model="disable2" @click.stop>禁用</yp-checkbox>
          <yp-button size="small" @click.stop>操作</yp-button>
        </yp-space>
      </template>
      {{ panelText }}
    </yp-collapse-panel>
    <yp-collapse-panel
      panel-key="3"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable3"
    >
      <template #extra>
        <yp-space size="small" align="center">
          <yp-checkbox v-model="disable3" @click.stop>禁用</yp-checkbox>
          <yp-button size="small" @click.stop>操作</yp-button>
        </yp-space>
      </template>
      {{ panelText }}
    </yp-collapse-panel>
  </yp-collapse>
</template>`,
  react: `import { useState } from 'react'
import { Button, Checkbox, Collapse, CollapsePanel, Space } from 'yp-react'

export function Demo() {
  const [disable0, setDisable0] = useState(false)
const [disable1, setDisable1] = useState(true)
const [disable2, setDisable2] = useState(false)
const [disable3, setDisable3] = useState(true)
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
  return (
    <>
      <Collapse defaultActiveKey={['0']}>
          <CollapsePanel
            panelKey="0"
            header="这是一个折叠标题可以设置右侧操作区域"
            disabled={disable0}
          >
            <>
              <Space size="small" align="center">
                <Checkbox value={disable0} onChange={setdisable0} @click.stop>禁用</Checkbox>
                <Button size="small" @click.stop>操作</Button>
              </Space>
            </>
            {{ panelText }}
          </CollapsePanel>
          <CollapsePanel
            panelKey="1"
            header="这是一个折叠标题可以设置右侧操作区域"
            disabled={disable1}
          >
            <>
              <Space size="small" align="center">
                <Checkbox value={disable1} onChange={setdisable1} @click.stop>禁用</Checkbox>
                <Button size="small" @click.stop>操作</Button>
              </Space>
            </>
            {{ panelText }}
          </CollapsePanel>
          <CollapsePanel
            panelKey="2"
            header="这是一个折叠标题可以设置右侧操作区域"
            disabled={disable2}
          >
            <>
              <Space size="small" align="center">
                <Checkbox value={disable2} onChange={setdisable2} @click.stop>禁用</Checkbox>
                <Button size="small" @click.stop>操作</Button>
              </Space>
            </>
            {{ panelText }}
          </CollapsePanel>
          <CollapsePanel
            panelKey="3"
            header="这是一个折叠标题可以设置右侧操作区域"
            disabled={disable3}
          >
            <>
              <Space size="small" align="center">
                <Checkbox value={disable3} onChange={setdisable3} @click.stop>禁用</Checkbox>
                <Button size="small" @click.stop>操作</Button>
              </Space>
            </>
            {{ panelText }}
          </CollapsePanel>
        </Collapse>
    </>
  )
}`,
};
export const borderlessCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Checkbox, Collapse, CollapsePanel, Space } from 'yp-plus'

const disabled = ref(false)
const borderless = ref(true)
const showArrow = ref(true)
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <div class="collapse-demo">
    <YpCollapse
      :disabled="disabled"
      :borderless="borderless"
      :expand-icon="showArrow"
      :default-active-key="['0']"
    >
      <YpCollapsePanel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="1" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="2" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="3" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
    </YpCollapse>
    <YpSpace align="center" wrap>
      <YpCheckbox v-model="disabled">全部禁用</YpCheckbox>
      <YpCheckbox v-model="borderless">无边框模式</YpCheckbox>
      <YpCheckbox v-model="showArrow">显示箭头</YpCheckbox>
    </YpSpace>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Checkbox, Collapse, CollapsePanel, Space } from 'yp-ui'

const disabled = ref(false)
const borderless = ref(true)
const showArrow = ref(true)
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
</script>

<template>
  <div class="collapse-demo">
    <yp-collapse
      :disabled="disabled"
      :borderless="borderless"
      :expand-icon="showArrow"
      :default-active-key="['0']"
    >
      <yp-collapse-panel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="1" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="2" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="3" header="这是一个折叠标题">
        {{ panelText }}
      </yp-collapse-panel>
    </yp-collapse>
    <yp-space align="center" wrap>
      <yp-checkbox v-model="disabled">全部禁用</yp-checkbox>
      <yp-checkbox v-model="borderless">无边框模式</yp-checkbox>
      <yp-checkbox v-model="showArrow">显示箭头</yp-checkbox>
    </yp-space>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { Checkbox, Collapse, CollapsePanel, Space } from 'yp-react'

export function Demo() {
  const [disabled, setDisabled] = useState(false)
const [borderless, setBorderless] = useState(true)
const [showArrow, setShowArrow] = useState(true)
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。'
  return (
    <>
      <div className="collapse-demo">
          <Collapse
            disabled={disabled}
            borderless={borderless}
            expandIcon={showArrow}
            defaultActiveKey={['0']}
          >
            <CollapsePanel panelKey="0" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="1" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="2" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="3" header="这是一个折叠标题">
              {{ panelText }}
            </CollapsePanel>
          </Collapse>
          <Space align="center" wrap>
            <Checkbox value={disabled} onChange={setdisabled}>全部禁用</Checkbox>
            <Checkbox value={borderless} onChange={setborderless}>无边框模式</Checkbox>
            <Checkbox value={showArrow} onChange={setshowArrow}>显示箭头</Checkbox>
          </Space>
        </div>
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Collapse, CollapsePanel, RadioButton, RadioGroup } from 'yp-plus'

const size = ref('medium')
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。'
</script>

<template>
  <div class="collapse-demo">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <YpCollapse :size="size" :default-active-key="['1']">
      <YpCollapsePanel panel-key="1" header="一致性 Consistency">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="2" header="反馈 Feedback">
        {{ panelText }}
      </YpCollapsePanel>
    </YpCollapse>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Collapse, CollapsePanel, RadioButton, RadioGroup } from 'yp-ui'

const size = ref('medium')
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。'
</script>

<template>
  <div class="collapse-demo">
    <yp-radio-group v-model="size" option-type="button" size="sm">
      <yp-radio-button value="small">small</yp-radio-button>
      <yp-radio-button value="medium">medium</yp-radio-button>
      <yp-radio-button value="large">large</yp-radio-button>
    </yp-radio-group>
    <yp-collapse :size="size" :default-active-key="['1']">
      <yp-collapse-panel panel-key="1" header="一致性 Consistency">
        {{ panelText }}
      </yp-collapse-panel>
      <yp-collapse-panel panel-key="2" header="反馈 Feedback">
        {{ panelText }}
      </yp-collapse-panel>
    </yp-collapse>
  </div>
</template>

<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { Collapse, CollapsePanel, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [size, setSize] = useState('medium')
const panelText = '这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。'
  return (
    <>
      <div className="collapse-demo">
          <RadioGroup value={size} onChange={setsize} optionType="button" size="sm">
            <RadioButton value="small">small</RadioButton>
            <RadioButton value="medium">medium</RadioButton>
            <RadioButton value="large">large</RadioButton>
          </RadioGroup>
          <Collapse size={size} defaultActiveKey={['1']}>
            <CollapsePanel panelKey="1" header="一致性 Consistency">
              {{ panelText }}
            </CollapsePanel>
            <CollapsePanel panelKey="2" header="反馈 Feedback">
              {{ panelText }}
            </CollapsePanel>
          </Collapse>
        </div>
    </>
  )
}`,
};
