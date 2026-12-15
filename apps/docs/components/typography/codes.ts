import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Link, Paragraph, Text, Title } from 'yp-plus'
</script>

<template>
  <div class="typo-demo">
    <YpTitle :level="1">h1. YP Design</YpTitle>
    <YpTitle :level="2">h2. YP Design</YpTitle>
    <YpTitle :level="3">h3. YP Design</YpTitle>
    <YpTitle :level="4">h4. YP Design</YpTitle>
    <YpTitle :level="5">h5. YP Design</YpTitle>
    <YpTitle level="h6">h6. YP Design</YpTitle>
    <YpParagraph> 排版组件用于展示标题、正文与链接，能力 </YpParagraph>
    <YpText type="secondary">次要说明文字</YpText> <br />
    <YpLink href="https://example.com" target="_blank">外链链接</YpLink>
  </div>
</template>

<style scoped>
.typo-demo :deep(.yp-title) {
  margin-bottom: 0.35rem;
}
.typo-demo :deep(.yp-paragraph) {
  margin-top: 0.75rem;
}
</style>`,
  vue2: `<script>
import { Link, Paragraph, Text, Title } from 'yp-ui'
</script>

<template>
  <div class="typo-demo">
    <yp-title :level="1">h1. YP Design</yp-title>
    <yp-title :level="2">h2. YP Design</yp-title>
    <yp-title :level="3">h3. YP Design</yp-title>
    <yp-title :level="4">h4. YP Design</yp-title>
    <yp-title :level="5">h5. YP Design</yp-title>
    <yp-title level="h6">h6. YP Design</yp-title>
    <yp-paragraph> 排版组件用于展示标题、正文与链接，能力 </yp-paragraph>
    <yp-text type="secondary">次要说明文字</yp-text> <br />
    <yp-link href="https://example.com" target="_blank">外链链接</yp-link>
  </div>
</template>

<style scoped>
.typo-demo :deep(.yp-title) {
  margin-bottom: 0.35rem;
}
.typo-demo :deep(.yp-paragraph) {
  margin-top: 0.75rem;
}
</style>`,
  react: `import { Link, Paragraph, Text, Title } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="typo-demo">
          <Title level={1}>h1. YP Design</Title>
          <Title level={2}>h2. YP Design</Title>
          <Title level={3}>h3. YP Design</Title>
          <Title level={4}>h4. YP Design</Title>
          <Title level={5}>h5. YP Design</Title>
          <Title level="h6">h6. YP Design</Title>
          <Paragraph> 排版组件用于展示标题、正文与链接，能力 </Paragraph>
          <Text type="secondary">次要说明文字</Text> <br />
          <Link href="https://example.com" target="_blank">外链链接</Link>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Text } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpText>Default</YpText> <YpText type="primary">Primary</YpText>
      <YpText type="secondary">Secondary</YpText>
      <YpText type="success">Success</YpText>
      <YpText type="warning">Warning</YpText>
      <YpText type="danger">Danger</YpText>
      <YpText theme="error">Error(=danger)</YpText>
      <YpText disabled>Disabled</YpText>
    </div>
    <div class="demo-row">
      <YpText strong>加粗</YpText> <YpText italic>斜体</YpText>
      <YpText underline>下划线</YpText> <YpText mark>标记</YpText>
      <YpText :mark="'#b5c7ff'">自定义标记色</YpText>
      <YpText code>code</YpText> <YpText keyboard>Keyboard</YpText>
      <YpText deleted type="danger">删除</YpText>
    </div>
    <div class="demo-row">
      <YpText size="large">Large</YpText>
      <YpText size="default">Default</YpText>
      <YpText size="small">Small</YpText> <YpText :depth="1">Depth 1</YpText>
      <YpText :depth="2">Depth 2</YpText> <YpText :depth="3">Depth 3</YpText>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Text } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-text>Default</yp-text> <yp-text type="primary">Primary</yp-text>
      <yp-text type="secondary">Secondary</yp-text>
      <yp-text type="success">Success</yp-text>
      <yp-text type="warning">Warning</yp-text>
      <yp-text type="danger">Danger</yp-text>
      <yp-text theme="error">Error(=danger)</yp-text>
      <yp-text disabled>Disabled</yp-text>
    </div>
    <div class="demo-row">
      <yp-text strong>加粗</yp-text> <yp-text italic>斜体</yp-text>
      <yp-text underline>下划线</yp-text> <yp-text mark>标记</yp-text>
      <yp-text :mark="'#b5c7ff'">自定义标记色</yp-text>
      <yp-text code>code</yp-text> <yp-text keyboard>Keyboard</yp-text>
      <yp-text deleted type="danger">删除</yp-text>
    </div>
    <div class="demo-row">
      <yp-text size="large">Large</yp-text>
      <yp-text size="default">Default</yp-text>
      <yp-text size="small">Small</yp-text> <yp-text :depth="1">Depth 1</yp-text>
      <yp-text :depth="2">Depth 2</yp-text> <yp-text :depth="3">Depth 3</yp-text>
    </div>
  </div>
</template>`,
  react: `import { Text } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Text>Default</Text> <Text type="primary">Primary</Text>
            <Text type="secondary">Secondary</Text>
            <Text type="success">Success</Text>
            <Text type="warning">Warning</Text>
            <Text type="danger">Danger</Text>
            <Text theme="error">Error(=danger)</Text>
            <Text disabled>Disabled</Text>
          </div>
          <div className="demo-row">
            <Text strong>加粗</Text> <Text italic>斜体</Text>
            <Text underline>下划线</Text> <Text mark>标记</Text>
            <Text mark={'#b5c7ff'}>自定义标记色</Text>
            <Text code>code</Text> <Text keyboard>Keyboard</Text>
            <Text deleted type="danger">删除</Text>
          </div>
          <div className="demo-row">
            <Text size="large">Large</Text>
            <Text size="default">Default</Text>
            <Text size="small">Small</Text> <Text depth={1}>Depth 1</Text>
            <Text depth={2}>Depth 2</Text> <Text depth={3}>Depth 3</Text>
          </div>
        </div>
    </>
  )
}`,
};
export const ellipsisCodes: DemoCodes = {
  vue3: `<script setup>
import { Paragraph } from 'yp-plus'

const longText =
  "YP Design 排版组件支持单行与多行省略。当文本超出容器宽度或指定行数时显示省略号，并可配置展开 / 收起。";
</script>

<template>
  <div class="demo-col" style="max-width: 480px">
    <YpParagraph ellipsis>{{ longText }}</YpParagraph>
    <YpParagraph truncated>{{ longText }}</YpParagraph>
    <YpParagraph :line-clamp="2">{{ longText }}</YpParagraph>
    <YpParagraph :ellipsis="{ rows: 2, expandable: true, collapsible: true }">
      {{ longText }}
    </YpParagraph>
  </div>
</template>`,
  vue2: `<script>
import { Paragraph } from 'yp-ui'

const longText =
  "YP Design 排版组件支持单行与多行省略。当文本超出容器宽度或指定行数时显示省略号，并可配置展开 / 收起。";
</script>

<template>
  <div class="demo-col" style="max-width: 480px">
    <yp-paragraph ellipsis>{{ longText }}</yp-paragraph>
    <yp-paragraph truncated>{{ longText }}</yp-paragraph>
    <yp-paragraph :line-clamp="2">{{ longText }}</yp-paragraph>
    <yp-paragraph :ellipsis="{ rows: 2, expandable: true, collapsible: true }">
      {{ longText }}
    </yp-paragraph>
  </div>
</template>`,
  react: `import { Paragraph } from 'yp-react'

export function Demo() {
  const longText =
    "YP Design 排版组件支持单行与多行省略。当文本超出容器宽度或指定行数时显示省略号，并可配置展开 / 收起。";
  return (
    <>
      <div className="demo-col" style="max-width: 480px">
          <Paragraph ellipsis>{{ longText }}</Paragraph>
          <Paragraph truncated>{{ longText }}</Paragraph>
          <Paragraph lineClamp={2}>{{ longText }}</Paragraph>
          <Paragraph ellipsis={{ rows: 2, expandable: true, collapsible: true }}>
            {{ longText }}
          </Paragraph>
        </div>
    </>
  )
}`,
};
export const interactiveCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Paragraph, Text, Title } from 'yp-plus'

const title = ref('可编辑标题：点击「编辑」修改')
function onTitleChange(v: string) { title.value = v
}
</script>

<template>
  <div class="demo-col">
    <YpParagraph copyable>
      这段文字可复制。点击右侧「复制」将内容写入剪贴板。
    </YpParagraph>
    <YpTitle :level="4" :editable="{ onChange: onTitleChange }">
      {{ title }}
    </YpTitle>
    <YpText content="也可通过 content 传入文案" copyable />
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Paragraph, Text, Title } from 'yp-ui'

const title = ref('可编辑标题：点击「编辑」修改')
function onTitleChange(v: string) { title.value = v
}
</script>

<template>
  <div class="demo-col">
    <yp-paragraph copyable>
      这段文字可复制。点击右侧「复制」将内容写入剪贴板。
    </yp-paragraph>
    <yp-title :level="4" :editable="{ onChange: onTitleChange }">
      {{ title }}
    </yp-title>
    <yp-text content="也可通过 content 传入文案" copyable />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Paragraph, Text, Title } from 'yp-react'

export function Demo() {
  const [title, setTitle] = useState('可编辑标题：点击「编辑」修改')
function onTitleChange(v: string) { title.value = v
  }
return (
    <>
      <div className="demo-col">
          <Paragraph copyable>
            这段文字可复制。点击右侧「复制」将内容写入剪贴板。
          </Paragraph>
          <Title level={4} editable={{ onChange: onTitleChange }}>
            {{ title }}
          </Title>
          <Text content="也可通过 content 传入文案" copyable />
        </div>
    </>
  )
}`,
};
