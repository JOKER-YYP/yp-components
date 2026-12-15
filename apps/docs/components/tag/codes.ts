import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Tag } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpTag>默认</YpTag> <YpTag theme="primary">Primary</YpTag>
      <YpTag theme="success">Success</YpTag>
      <YpTag theme="warning">Warning</YpTag>
      <YpTag theme="danger">Danger</YpTag> <YpTag theme="info">Info</YpTag>
      <YpTag type="error">Error(=danger)</YpTag>
    </div>
    <div class="demo-row">
      <YpTag theme= "primary"
variant="light">light</YpTag>
      <YpTag theme= "primary"
variant="dark">dark</YpTag>
      <YpTag theme= "primary"
variant="solid">solid</YpTag>
      <YpTag theme= "primary"
variant="outline">outline</YpTag>
      <YpTag theme= "primary"
variant="light-outline">light-outline</YpTag>
      <YpTag theme="success" effect="plain">effect=plain</YpTag>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Tag } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-tag>默认</yp-tag> <yp-tag theme="primary">Primary</yp-tag>
      <yp-tag theme="success">Success</yp-tag>
      <yp-tag theme="warning">Warning</yp-tag>
      <yp-tag theme="danger">Danger</yp-tag> <yp-tag theme="info">Info</yp-tag>
      <yp-tag type="error">Error(=danger)</yp-tag>
    </div>
    <div class="demo-row">
      <yp-tag theme= "primary"
variant="light">light</yp-tag>
      <yp-tag theme= "primary"
variant="dark">dark</yp-tag>
      <yp-tag theme= "primary"
variant="solid">solid</yp-tag>
      <yp-tag theme= "primary"
variant="outline">outline</yp-tag>
      <yp-tag theme= "primary"
variant="light-outline">light-outline</yp-tag>
      <yp-tag theme="success" effect="plain">effect=plain</yp-tag>
    </div>
  </div>
</template>`,
  react: `import { Tag } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Tag>默认</Tag> <Tag theme="primary">Primary</Tag>
            <Tag theme="success">Success</Tag>
            <Tag theme="warning">Warning</Tag>
            <Tag theme="danger">Danger</Tag> <Tag theme="info">Info</Tag>
            <Tag type="error">Error(=danger)</Tag>
          </div>
          <div className="demo-row">
            <Tag theme= "primary"
variant="light">light</Tag>
            <Tag theme= "primary"
variant="dark">dark</Tag>
            <Tag theme= "primary"
variant="solid">solid</Tag>
            <Tag theme= "primary"
variant="outline">outline</Tag>
            <Tag theme= "primary"
variant="light-outline">light-outline</Tag>
            <Tag theme="success" effect="plain">effect=plain</Tag>
          </div>
        </div>
    </>
  )
}`,
};
export const sizeShapeCodes: DemoCodes = {
  vue3: `<script setup>
import { Tag } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpTag size="tiny">tiny</YpTag> <YpTag size="small">small</YpTag>
      <YpTag>medium</YpTag> <YpTag size="large">large</YpTag>
    </div>
    <div class="demo-row">
      <YpTag theme="primary">square</YpTag>
      <YpTag theme="primary" shape="round">round</YpTag>
      <YpTag theme="primary" round>round(=bool)</YpTag>
      <YpTag theme="primary" shape="mark">mark</YpTag>
    </div>
    <div class="demo-row">
      <YpTag theme="primary" hit>hit 描边</YpTag>
      <YpTag theme="primary" :bordered="false">borderless</YpTag>
      <YpTag theme="primary" strong>strong</YpTag>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Tag } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-tag size="tiny">tiny</yp-tag> <yp-tag size="small">small</yp-tag>
      <yp-tag>medium</yp-tag> <yp-tag size="large">large</yp-tag>
    </div>
    <div class="demo-row">
      <yp-tag theme="primary">square</yp-tag>
      <yp-tag theme="primary" shape="round">round</yp-tag>
      <yp-tag theme="primary" round>round(=bool)</yp-tag>
      <yp-tag theme="primary" shape="mark">mark</yp-tag>
    </div>
    <div class="demo-row">
      <yp-tag theme="primary" hit>hit 描边</yp-tag>
      <yp-tag theme="primary" :bordered="false">borderless</yp-tag>
      <yp-tag theme="primary" strong>strong</yp-tag>
    </div>
  </div>
</template>`,
  react: `import { Tag } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Tag size="tiny">tiny</Tag> <Tag size="small">small</Tag>
            <Tag>medium</Tag> <Tag size="large">large</Tag>
          </div>
          <div className="demo-row">
            <Tag theme="primary">square</Tag>
            <Tag theme="primary" shape="round">round</Tag>
            <Tag theme="primary" round>round(=bool)</Tag>
            <Tag theme="primary" shape="mark">mark</Tag>
          </div>
          <div className="demo-row">
            <Tag theme="primary" hit>hit 描边</Tag>
            <Tag theme="primary" bordered={false}>borderless</Tag>
            <Tag theme="primary" strong>strong</Tag>
          </div>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Tag } from 'yp-plus'

const tags = ref(['标签一', '标签二', '标签三'])
const checked = ref(true)
const checkedB = ref(false)
function onClose(index: number) { tags.value.splice(index, 1) }
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpTag
        v-for="(name, index) in tags"
        :key="name"
        theme="primary"
        closable
        @close="onClose(index)"
      >
        {{ name }}
      </YpTag>
    </div>
    <div class="demo-row">
      <YpTag checkable v-model:checked="checked">可选中 A</YpTag>
      <YpTag checkable v-model:checked="checkedB" theme="success"
        >可选中 B</YpTag
      >
      <YpTag disabled>禁用</YpTag>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Tag } from 'yp-ui'

const tags = ref(['标签一', '标签二', '标签三'])
const checked = ref(true)
const checkedB = ref(false)
function onClose(index: number) { tags.value.splice(index, 1) }
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-tag
        v-for="(name, index) in tags"
        :key="name"
        theme="primary"
        closable
        @close="onClose(index)"
      >
        {{ name }}
      </yp-tag>
    </div>
    <div class="demo-row">
      <yp-tag checkable v-model:checked="checked">可选中 A</yp-tag>
      <yp-tag checkable v-model:checked="checkedB" theme="success"
        >可选中 B</yp-tag
      >
      <yp-tag disabled>禁用</yp-tag>
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Tag } from 'yp-react'

export function Demo() {
  const [tags, setTags] = useState(['标签一', '标签二', '标签三'])
const [checked, setChecked] = useState(true)
const [checkedB, setCheckedB] = useState(false)
function onClose(index: number) { tags.value.splice(index, 1) }
return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Tag
              vFor="(name, index) in tags"
              key={name}
              theme="primary"
              closable
              onClose={() => { onClose(index) }}
            >
              {{ name }}
            </Tag>
          </div>
          <div className="demo-row">
            <Tag checkable checked={checked} onCheckedChange={setChecked}>可选中 A</Tag>
            <Tag checkable checked={checkedB} onCheckedChange={setCheckedB} theme="success"
              >可选中 B</Tag
            >
            <Tag disabled>禁用</Tag>
          </div>
        </div>
    </>
  )
}`,
};
export const colorCodes: DemoCodes = {
  vue3: `<script setup>
import { Tag } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpTag color="#626aef">自定义色</YpTag>
      <YpTag color= "#626aef"
variant="solid">solid 自定义</YpTag>
      <YpTag color= "#626aef"
variant="outline">outline 自定义</YpTag>
      <YpTag
        :color="{
          color: '#e8f8f2',
          textColor: '#0d9c6d',
          borderColor: '#9fe0c5',
        }"
      >
        色对象
      </YpTag>
    </div>
    <div class="demo-row">
      <YpTag :max-width="120" title="超长文本会省略并可用 title 提示">
        默认超八个字超长文本标签超长省略文本标签
      </YpTag>
      <YpTag href="https://example.com" target="_blank" theme="primary"
        >链接标签</YpTag
      >
      <YpTag theme="primary"> <template #icon>●</template> 带图标 </YpTag>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Tag } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-tag color="#626aef">自定义色</yp-tag>
      <yp-tag color= "#626aef"
variant="solid">solid 自定义</yp-tag>
      <yp-tag color= "#626aef"
variant="outline">outline 自定义</yp-tag>
      <yp-tag
        :color="{
          color: '#e8f8f2',
          textColor: '#0d9c6d',
          borderColor: '#9fe0c5',
        }"
      >
        色对象
      </yp-tag>
    </div>
    <div class="demo-row">
      <yp-tag :max-width="120" title="超长文本会省略并可用 title 提示">
        默认超八个字超长文本标签超长省略文本标签
      </yp-tag>
      <yp-tag href="https://example.com" target="_blank" theme="primary"
        >链接标签</yp-tag
      >
      <yp-tag theme="primary"> <template #icon>●</template> 带图标 </yp-tag>
    </div>
  </div>
</template>`,
  react: `import { Tag } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Tag color="#626aef">自定义色</Tag>
            <Tag color= "#626aef"
variant="solid">solid 自定义</Tag>
            <Tag color= "#626aef"
variant="outline">outline 自定义</Tag>
            <Tag
              color={{
                color: '#e8f8f2',
                textColor: '#0d9c6d',
                borderColor: '#9fe0c5',
              }}
            >
              色对象
            </Tag>
          </div>
          <div className="demo-row">
            <Tag maxWidth={120} title="超长文本会省略并可用 title 提示">
              默认超八个字超长文本标签超长省略文本标签
            </Tag>
            <Tag href="https://example.com" target="_blank" theme="primary"
              >链接标签</Tag
            >
            <Tag theme="primary"> <>●</> 带图标 </Tag>
          </div>
        </div>
    </>
  )
}`,
};
