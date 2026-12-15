import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TabPane, Tabs } from 'yp-plus'

const active = ref("1");
</script>

<template>
  <YpTabs v-model="active">
    <YpTabPane tab-key="1" label="概览">概览内容</YpTabPane>
    <YpTabPane tab-key="2" label="明细">明细内容</YpTabPane>
    <YpTabPane tab-key="3" label="设置" disabled>禁用项</YpTabPane>
  </YpTabs>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { TabPane, Tabs } from 'yp-ui'

const active = ref("1");
</script>

<template>
  <yp-tabs v-model="active">
    <yp-tab-pane tab-key="1" label="概览">概览内容</yp-tab-pane>
    <yp-tab-pane tab-key="2" label="明细">明细内容</yp-tab-pane>
    <yp-tab-pane tab-key="3" label="设置" disabled>禁用项</yp-tab-pane>
  </yp-tabs>
</template>`,
  react: `import { useState } from 'react'
import { TabPane, Tabs } from 'yp-react'

export function Demo() {
  const [active, setActive] = useState("1")
  ;
  return (
    <>
      <Tabs value={active} onChange={setactive}>
          <TabPane tabKey="1" label="概览">概览内容</TabPane>
          <TabPane tabKey="2" label="明细">明细内容</TabPane>
          <TabPane tabKey="3" label="设置" disabled>禁用项</TabPane>
        </Tabs>
    </>
  )
}`,
};
export const cardCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TabPane, Tabs } from 'yp-plus'

const active = ref('a')
</script>

<template>
  <div class="demo-col">
    <YpTabs v-model="active" type="card">
      <YpTabPane tab-key="a" label="卡片一">卡片样式 A</YpTabPane>
      <YpTabPane tab-key="b" label="卡片二">卡片样式 B</YpTabPane>
    </YpTabs>
    <YpTabs v-model="active" type="border-card">
      <YpTabPane tab-key="a" label="边框卡片一">border-card A（EP）</YpTabPane>
      <YpTabPane tab-key="b" label="边框卡片二">border-card B</YpTabPane>
    </YpTabs>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>`,
  vue2: `<script>
import { TabPane, Tabs } from 'yp-ui'

export default {
  data() {
    return {
    active: 'a',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-tabs v-model="active" type="card">
      <yp-tab-pane tab-key="a" label="卡片一">卡片样式 A</yp-tab-pane>
      <yp-tab-pane tab-key="b" label="卡片二">卡片样式 B</yp-tab-pane>
    </yp-tabs>
    <yp-tabs v-model="active" type="border-card">
      <yp-tab-pane tab-key="a" label="边框卡片一">border-card A（EP）</yp-tab-pane>
      <yp-tab-pane tab-key="b" label="边框卡片二">border-card B</yp-tab-pane>
    </yp-tabs>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>`,
  react: `import { useState } from 'react'
import { TabPane, Tabs } from 'yp-react'

export function Demo() {
  const [active, setActive] = useState('a')
  return (
    <>
      <div className="demo-col">
          <Tabs value={active} onChange={setactive} type="card">
            <TabPane tabKey="a" label="卡片一">卡片样式 A</TabPane>
            <TabPane tabKey="b" label="卡片二">卡片样式 B</TabPane>
          </Tabs>
          <Tabs value={active} onChange={setactive} type="border-card">
            <TabPane tabKey="a" label="边框卡片一">border-card A（EP）</TabPane>
            <TabPane tabKey="b" label="边框卡片二">border-card B</TabPane>
          </Tabs>
        </div>
    </>
  )
}`,
};
export const segmentCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TabPane, Tabs } from 'yp-plus'

const active = ref('1')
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
</style>`,
  vue2: `<script>
import { TabPane, Tabs } from 'yp-ui'

export default {
  data() {
    return {
    active: '1',
    }
  },
}
</script>

<template>
  <div class="demo-segment">
    <h3 class="demo-segment__title">五美金的礼品卡</h3>
    <yp-tabs v-model="active" type="segment" animated>
      <yp-tab-pane tab-key="1" label="第一章">
        听说亚马逊公司有个叫 Jeff
        的人，他是个软件工程师，正在家办公，突然接到电话说公司有个 SEV 2
        级别的服务故障。他急忙打开电脑，发现自己负责的服务挂了。
      </yp-tab-pane>
      <yp-tab-pane tab-key="2" label="第二章">
        Jeff
        一边排查日志一边联系同事，最终在一个配置变更里找到了问题根因，并快速回滚恢复了服务。
      </yp-tab-pane>
      <yp-tab-pane tab-key="3" label="第三章">
        故障恢复后，团队复盘了发布流程，补上了灰度与告警，Jeff
        也终于可以安心喝完那杯已经凉掉的咖啡。
      </yp-tab-pane>
    </yp-tabs>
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
</style>`,
  react: `import { useState } from 'react'
import { TabPane, Tabs } from 'yp-react'

export function Demo() {
  const [active, setActive] = useState('1')
  return (
    <>
      <div className="demo-segment">
          <h3 className="demo-segment__title">五美金的礼品卡</h3>
          <Tabs value={active} onChange={setactive} type="segment" animated>
            <TabPane tabKey="1" label="第一章">
              听说亚马逊公司有个叫 Jeff
              的人，他是个软件工程师，正在家办公，突然接到电话说公司有个 SEV 2
              级别的服务故障。他急忙打开电脑，发现自己负责的服务挂了。
            </TabPane>
            <TabPane tabKey="2" label="第二章">
              Jeff
              一边排查日志一边联系同事，最终在一个配置变更里找到了问题根因，并快速回滚恢复了服务。
            </TabPane>
            <TabPane tabKey="3" label="第三章">
              故障恢复后，团队复盘了发布流程，补上了灰度与告警，Jeff
              也终于可以安心喝完那杯已经凉掉的咖啡。
            </TabPane>
          </Tabs>
        </div>
    </>
  )
}`,
};
export const positionCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Space, TabPane, Tabs } from 'yp-plus'

const active = ref('1')
const pos = ref('left')
</script>

<template>
  <div class="demo-col">
    <YpSpace>
      <YpButton
        v-for="p in ['top', 'right', 'bottom', 'left'] as const"
        :key="p"
        size="sm"
        :variant="pos === p ? 'base' : 'outline'"
        @click="pos = p"
      >
        {{ p }}
      </YpButton>
    </YpSpace>
    <YpTabs v-model="active" :tab-position="pos" style="min-height: 160px">
      <YpTabPane tab-key="1" label="用户">User</YpTabPane>
      <YpTabPane tab-key="2" label="配置">Config</YpTabPane>
      <YpTabPane tab-key="3" label="角色">Role</YpTabPane>
    </YpTabs>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Button, Space, TabPane, Tabs } from 'yp-ui'

export default {
  data() {
    return {
    active: '1')
const pos = ref('left',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-space>
      <yp-button
        v-for="p in ['top', 'right', 'bottom', 'left'] as const"
        :key="p"
        size="sm"
        :variant="pos === p ? 'base' : 'outline'"
        @click="pos = p"
      >
        {{ p }}
      </yp-button>
    </yp-space>
    <yp-tabs v-model="active" :tab-position="pos" style="min-height: 160px">
      <yp-tab-pane tab-key="1" label="用户">User</yp-tab-pane>
      <yp-tab-pane tab-key="2" label="配置">Config</yp-tab-pane>
      <yp-tab-pane tab-key="3" label="角色">Role</yp-tab-pane>
    </yp-tabs>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Space, TabPane, Tabs } from 'yp-react'

export function Demo() {
  const [active, setActive] = useState('1')
const [pos, setPos] = useState('left')
  return (
    <>
      <div className="demo-col">
          <Space>
            <Button
              vFor="p in ['top', 'right', 'bottom', 'left'] as const"
              key={p}
              size="sm"
              variant={pos === p ? 'base' : 'outline'}
              onClick={() => { pos = p }}
            >
              {{ p }}
            </Button>
          </Space>
          <Tabs value={active} onChange={setactive} tabPosition={pos} style="min-height: 160px">
            <TabPane tabKey="1" label="用户">User</TabPane>
            <TabPane tabKey="2" label="配置">Config</TabPane>
            <TabPane tabKey="3" label="角色">Role</TabPane>
          </Tabs>
        </div>
    </>
  )
}`,
};
export const editableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, TabPane, Tabs } from 'yp-plus'

let idx = 2 const active = ref('1')
const renamable = ref(false)
const panes = ref([ { key: '1', label: 'Tab 1', content: 'Tab 1 content' }, { key: '2', label: 'Tab 2', content: 'Tab 2 content' }, ])
function onEdit( key: string | undefined, action: 'add' | 'remove' | 'rename', label?: string, ) { if (action === 'add') { const name = String(++idx) 
panes.value.push({ key: name, label: \`Tab \${name}\`, content: \`Tab \${name} content\`, }) 
active.value = name return } if (!key)
return
if (action === 'rename') { const pane = panes.value.find((p) => p.key === key) if (pane && label) pane.label = label
return }
const i = panes.value.findIndex((p) => p.key === key) if (i < 0) return panes.value.splice(i, 1) if (active.value === key) {
const next = panes.value[i] || panes.value[i - 1]
active.value = next?.key ?? '' } }
</script>

<template>
  <div class="demo-editable">
    <div class="demo-editable__toolbar">
      <YpButton
        size="sm"
        :variant="renamable ? 'solid' : 'outline'"
        @click="renamable = !renamable"
      >
        {{ renamable ? "关闭改名" : "开启改名" }}
      </YpButton>
      <span v-if="renamable" class="demo-editable__hint"
        >双击页签标题可改名</span
      >
    </div>
    <YpTabs
      v-model="active"
      type="card"
      editable
      :renamable="renamable"
      @edit="onEdit"
    >
      <YpTabPane
        v-for="pane in panes"
        :key="pane.key"
        :tab-key="pane.key"
        :label="pane.label"
      >
        {{ pane.content }}
      </YpTabPane>
    </YpTabs>
  </div>
</template>

<style scoped>
.demo-editable__toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.demo-editable__hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, TabPane, Tabs } from 'yp-ui'

let idx = 2 const active = ref('1')
const renamable = ref(false)
const panes = ref([ { key: '1', label: 'Tab 1', content: 'Tab 1 content' }, { key: '2', label: 'Tab 2', content: 'Tab 2 content' }, ])
function onEdit( key: string | undefined, action: 'add' | 'remove' | 'rename', label?: string, ) { if (action === 'add') { const name = String(++idx) 
panes.value.push({ key: name, label: \`Tab \${name}\`, content: \`Tab \${name} content\`, }) 
active.value = name return } if (!key)
return
if (action === 'rename') { const pane = panes.value.find((p) => p.key === key) if (pane && label) pane.label = label
return }
const i = panes.value.findIndex((p) => p.key === key) if (i < 0) return panes.value.splice(i, 1) if (active.value === key) {
const next = panes.value[i] || panes.value[i - 1]
active.value = next?.key ?? '' } }
</script>

<template>
  <div class="demo-editable">
    <div class="demo-editable__toolbar">
      <yp-button
        size="sm"
        :variant="renamable ? 'solid' : 'outline'"
        @click="renamable = !renamable"
      >
        {{ renamable ? "关闭改名" : "开启改名" }}
      </yp-button>
      <span v-if="renamable" class="demo-editable__hint"
        >双击页签标题可改名</span
      >
    </div>
    <yp-tabs
      v-model="active"
      type="card"
      editable
      :renamable="renamable"
      @edit="onEdit"
    >
      <yp-tab-pane
        v-for="pane in panes"
        :key="pane.key"
        :tab-key="pane.key"
        :label="pane.label"
      >
        {{ pane.content }}
      </yp-tab-pane>
    </yp-tabs>
  </div>
</template>

<style scoped>
.demo-editable__toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.demo-editable__hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { useState } from 'react'
import { Button, TabPane, Tabs } from 'yp-react'

export function Demo() {
  const [active, setActive] = useState('1')
const [renamable, setRenamable] = useState(false)
const [panes, setPanes] = useState([ { key: '1', label: 'Tab 1', content: 'Tab 1 content' }, { key: '2', label: 'Tab 2', content: 'Tab 2 content' }, ])
let idx = 2
function onEdit( key: string | undefined, action: 'add' | 'remove' | 'rename', label?: string, ) { if (action === 'add') { const name = String(++idx) 
panes.value.push({ key: name, label: \`Tab \${name}\`, content: \`Tab \${name} content\`, }) 
active.value = name return } if (!key)
return
if (action === 'rename') { const pane = panes.value.find((p) => p.key === key) if (pane && label) pane.label = label
return }
const i = panes.value.findIndex((p) => p.key === key) if (i < 0) return panes.value.splice(i, 1) if (active.value === key) {
const next = panes.value[i] || panes.value[i - 1]
active.value = next?.key ?? '' } }
return (
    <>
      <div className="demo-editable">
          <div className="demo-editable__toolbar">
            <Button
              size="sm"
              variant={renamable ? 'solid' : 'outline'}
              onClick={() => { renamable = !renamable }}
            >
              {{ renamable ? "关闭改名" : "开启改名" }}
            </Button>
            <span className="demo-editable__hint"
              >双击页签标题可改名</span
            >
          </div>
          <Tabs
            value={active} onChange={setactive}
            type="card"
            editable
            renamable={renamable}
            onEdit={onEdit}
          >
            <TabPane
              vFor="pane in panes"
              key={pane.key}
              tabKey={pane.key}
              label={pane.label}
            >
              {{ pane.content }}
            </TabPane>
          </Tabs>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, TabPane, Tabs } from 'yp-plus'

const active = ref("1");
</script>

<template>
  <YpTabs v-model="active" centered>
    <template #extra>
      <YpButton size= "sm"
variant="outline">操作</YpButton>
    </template>
    <YpTabPane tab-key="1" label="概览">带 extra / 居中导航</YpTabPane>
    <YpTabPane tab-key="2" label="明细">明细内容</YpTabPane>
  </YpTabs>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, TabPane, Tabs } from 'yp-ui'

const active = ref("1");
</script>

<template>
  <yp-tabs v-model="active" centered>
    <template #extra>
      <yp-button size= "sm"
variant="outline">操作</yp-button>
    </template>
    <yp-tab-pane tab-key="1" label="概览">带 extra / 居中导航</yp-tab-pane>
    <yp-tab-pane tab-key="2" label="明细">明细内容</yp-tab-pane>
  </yp-tabs>
</template>`,
  react: `import { useState } from 'react'
import { Button, TabPane, Tabs } from 'yp-react'

export function Demo() {
  const [active, setActive] = useState("1")
  ;
  return (
    <>
      <Tabs value={active} onChange={setactive} centered>
          <>
            <Button size= "sm"
variant="outline">操作</Button>
          </>
          <TabPane tabKey="1" label="概览">带 extra / 居中导航</TabPane>
          <TabPane tabKey="2" label="明细">明细内容</TabPane>
        </Tabs>
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TabPane, Tabs } from 'yp-plus'

const active = ref('1')
</script>

<template>
  <div class="demo-col">
    <YpTabs v-model="active" size="small">
      <YpTabPane tab-key="1" label="Small">小尺寸</YpTabPane>
      <YpTabPane tab-key="2" label="面板">内容</YpTabPane>
    </YpTabs>
    <YpTabs v-model="active" size="medium" stretch>
      <YpTabPane tab-key="1" label="Medium + stretch"
        >均分宽度（EP stretch）</YpTabPane
      >
      <YpTabPane tab-key="2" label="面板二">内容</YpTabPane>
    </YpTabs>
    <YpTabs v-model="active" size="large" animated>
      <YpTabPane tab-key="1" label="Large">大尺寸 + animated</YpTabPane>
      <YpTabPane tab-key="2" label="面板二">内容</YpTabPane>
    </YpTabs>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>`,
  vue2: `<script>
import { TabPane, Tabs } from 'yp-ui'

export default {
  data() {
    return {
    active: '1',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-tabs v-model="active" size="small">
      <yp-tab-pane tab-key="1" label="Small">小尺寸</yp-tab-pane>
      <yp-tab-pane tab-key="2" label="面板">内容</yp-tab-pane>
    </yp-tabs>
    <yp-tabs v-model="active" size="medium" stretch>
      <yp-tab-pane tab-key="1" label="Medium + stretch"
        >均分宽度（EP stretch）</yp-tab-pane
      >
      <yp-tab-pane tab-key="2" label="面板二">内容</yp-tab-pane>
    </yp-tabs>
    <yp-tabs v-model="active" size="large" animated>
      <yp-tab-pane tab-key="1" label="Large">大尺寸 + animated</yp-tab-pane>
      <yp-tab-pane tab-key="2" label="面板二">内容</yp-tab-pane>
    </yp-tabs>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>`,
  react: `import { useState } from 'react'
import { TabPane, Tabs } from 'yp-react'

export function Demo() {
  const [active, setActive] = useState('1')
  return (
    <>
      <div className="demo-col">
          <Tabs value={active} onChange={setactive} size="small">
            <TabPane tabKey="1" label="Small">小尺寸</TabPane>
            <TabPane tabKey="2" label="面板">内容</TabPane>
          </Tabs>
          <Tabs value={active} onChange={setactive} size="medium" stretch>
            <TabPane tabKey="1" label="Medium + stretch"
              >均分宽度（EP stretch）</TabPane
            >
            <TabPane tabKey="2" label="面板二">内容</TabPane>
          </Tabs>
          <Tabs value={active} onChange={setactive} size="large" animated>
            <TabPane tabKey="1" label="Large">大尺寸 + animated</TabPane>
            <TabPane tabKey="2" label="面板二">内容</TabPane>
          </Tabs>
        </div>
    </>
  )
}`,
};
