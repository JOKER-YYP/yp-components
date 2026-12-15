import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input, QRCode } from 'yp-plus'

const text = ref('https://yp-ui.dev')
</script>

<template>
  <div class="qr-basic">
    <YpQRCode :value="text || '-'" />
    <YpInput
      v-model="text"
      placeholder="输入链接或文本"
      style="max-width: 320px"
    />
  </div>
</template>

<style scoped>
.qr-basic {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Input, QRCode } from 'yp-ui'

export default {
  data() {
    return {
    text: 'https://yp-ui.dev',
    }
  },
}
</script>

<template>
  <div class="qr-basic">
    <yp-qr-code :value="text || '-'" />
    <yp-input
      v-model="text"
      placeholder="输入链接或文本"
      style="max-width: 320px"
    />
  </div>
</template>

<style scoped>
.qr-basic {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Input, QRCode } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('https://yp-ui.dev')
  return (
    <>
      <div className="qr-basic">
          <QRCode value={text || '-'} />
          <Input
            value={text} onChange={settext}
            placeholder="输入链接或文本"
            style={{ width: 320 }} />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { QRCode, Space } from 'yp-plus'
</script>

<template>
  <YpSpace>
    <YpQRCode value="YP UI" :size="120" color="#0052d9" bg-color="#f0f5ff" />
    <YpQRCode value="YP UI" :size="120" color="#2ba471" bg-color="#e8f8f0" />
    <YpQRCode
      value="YP UI"
      :size="120"
      color="#e37318"
      bg-color="#fff7e8"
      borderless
    />
  </YpSpace>
</template>`,
  vue2: `<script>
import { QRCode, Space } from 'yp-ui'
</script>

<template>
  <yp-space>
    <yp-qr-code value="YP UI" :size="120" color="#0052d9" bg-color="#f0f5ff" />
    <yp-qr-code value="YP UI" :size="120" color="#2ba471" bg-color="#e8f8f0" />
    <yp-qr-code
      value="YP UI"
      :size="120"
      color="#e37318"
      bg-color="#fff7e8"
      borderless
    />
  </yp-space>
</template>`,
  react: `import { QRCode, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space>
          <QRCode value="YP UI" size={120} color="#0052d9" bgColor="#f0f5ff" />
          <QRCode value="YP UI" size={120} color="#2ba471" bgColor="#e8f8f0" />
          <QRCode
            value="YP UI"
            size={120}
            color="#e37318"
            bgColor="#fff7e8"
            borderless />
        </Space>
    </>
  )
}`,
};
export const iconCodes: DemoCodes = {
  vue3: `<script setup>
import { QRCode } from 'yp-plus'
</script>

<template>
  <YpQRCode
    value="https://yp-ui.dev"
    error-level="H"
    icon="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    :icon-size="40"
  />
</template>`,
  vue2: `<script>
import { QRCode } from 'yp-ui'
</script>

<template>
  <yp-qr-code
    value="https://yp-ui.dev"
    error-level="H"
    icon="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    :icon-size="40"
  />
</template>`,
  react: `import { QRCode } from 'yp-react'

export function Demo() {
  return (
    <>
      <QRCode
          value="https://yp-ui.dev"
          errorLevel="H"
          icon="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
          iconSize={40} />
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { QRCode, Space } from 'yp-plus'

function onRefresh() {
  console.log("refresh qrcode");
}
</script>

<template>
  <YpSpace wrap>
    <YpQRCode value="https://yp-ui.dev" status="loading" />
    <YpQRCode value="https://yp-ui.dev" status="expired" @refresh="onRefresh" />
    <YpQRCode value="https://yp-ui.dev" status="scanned" />
  </YpSpace>
</template>`,
  vue2: `<script>
import { QRCode, Space } from 'yp-ui'

function onRefresh() {
  console.log("refresh qrcode");
}
</script>

<template>
  <yp-space wrap>
    <yp-qr-code value="https://yp-ui.dev" status="loading" />
    <yp-qr-code value="https://yp-ui.dev" status="expired" @refresh="onRefresh" />
    <yp-qr-code value="https://yp-ui.dev" status="scanned" />
  </yp-space>
</template>`,
  react: `import { QRCode, Space } from 'yp-react'

export function Demo() {
  function onRefresh() {
    console.log("refresh qrcode");
  }
return (
    <>
      <Space wrap>
          <QRCode value="https://yp-ui.dev" status="loading" />
          <QRCode value="https://yp-ui.dev" status="expired" onRefresh={onRefresh} />
          <QRCode value="https://yp-ui.dev" status="scanned" />
        </Space>
    </>
  )
}`,
};
export const levelCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { QRCode, RadioButton, RadioGroup } from 'yp-plus'

import type { QRCodeErrorLevel } from 'yp-shared'
const level = ref('M')
const levels = ['L', 'M', 'Q', 'H']
</script>

<template>
  <div class="qr-level">
    <YpRadioGroup v-model="level" option-type="button" size="sm">
      <YpRadioButton v-for="l in levels" :key="l" :value="l">{{
        l
      }}</YpRadioButton>
    </YpRadioGroup>
    <YpQRCode
      :error-level="level"
      value="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    />
  </div>
</template>

<style scoped>
.qr-level {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { QRCode, RadioButton, RadioGroup } from 'yp-ui'

import type { QRCodeErrorLevel } from 'yp-shared'
const level = ref('M')
const levels = ['L', 'M', 'Q', 'H']
</script>

<template>
  <div class="qr-level">
    <yp-radio-group v-model="level" option-type="button" size="sm">
      <yp-radio-button v-for="l in levels" :key="l" :value="l">{{
        l
      }}</yp-radio-button>
    </yp-radio-group>
    <yp-qr-code
      :error-level="level"
      value="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    />
  </div>
</template>

<style scoped>
.qr-level {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}
</style>`,
  react: `import { useState } from 'react'
import { QRCode, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [level, setLevel] = useState('M')
const levels = ['L', 'M', 'Q', 'H']
  return (
    <>
      <div className="qr-level">
          <RadioGroup value={level} onChange={setlevel} optionType="button" size="sm">
            <RadioButton vFor="l in levels" key={l} value={l}>{{
              l
            }}</RadioButton>
          </RadioGroup>
          <QRCode
            errorLevel={level}
            value="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg" />
        </div>
    </>
  )
}`,
};
export const typeCodes: DemoCodes = {
  vue3: `<script setup>
import { QRCode, Space } from 'yp-plus'
</script>

<template>
  <YpSpace>
    <div class="col">
      <span>canvas</span> <YpQRCode value="https://yp-ui.dev" type="canvas" />
    </div>
    <div class="col">
      <span>svg</span> <YpQRCode value="https://yp-ui.dev" type="svg" />
    </div>
  </YpSpace>
</template>

<style scoped>
.col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
</style>`,
  vue2: `<script>
import { QRCode, Space } from 'yp-ui'
</script>

<template>
  <yp-space>
    <div class="col">
      <span>canvas</span> <yp-qr-code value="https://yp-ui.dev" type="canvas" />
    </div>
    <div class="col">
      <span>svg</span> <yp-qr-code value="https://yp-ui.dev" type="svg" />
    </div>
  </yp-space>
</template>

<style scoped>
.col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
</style>`,
  react: `import { QRCode, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space>
          <div className="col">
            <span>canvas</span> <QRCode value="https://yp-ui.dev" type="canvas" />
          </div>
          <div className="col">
            <span>svg</span> <QRCode value="https://yp-ui.dev" type="svg" />
          </div>
        </Space>
    </>
  )
}`,
};
export const downloadCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, QRCode } from 'yp-plus'

const qrRef = ref<{ download: (name?: string) => void; toDataURL: () => string } | null>( null,
)
function download() { qrRef.value?.download('yp-qrcode.png')
}
</script>

<template>
  <div class="qr-dl">
    <YpQRCode ref="qrRef" value="https://yp-ui.dev" :size="140" />
    <YpButton type="primary" @click="download">下载二维码</YpButton>
  </div>
</template>

<style scoped>
.qr-dl {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Button, QRCode } from 'yp-ui'

const qrRef = ref<{ download: (name?: string) => void; toDataURL: () => string } | null>( null,
)
function download() { qrRef.value?.download('yp-qrcode.png')
}
</script>

<template>
  <div class="qr-dl">
    <yp-qr-code ref="qrRef" value="https://yp-ui.dev" :size="140" />
    <yp-button type="primary" @click="download">下载二维码</yp-button>
  </div>
</template>

<style scoped>
.qr-dl {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>`,
  react: `import { Button, QRCode } from 'yp-react'

export function Demo() {
  const qrRef = ref<{ download: (name?: string) => void; toDataURL: () => string } | null>( null,
  )
function download() { qrRef.value?.download('yp-qrcode.png')
  }
return (
    <>
      <div className="qr-dl">
          <QRCode ref="qrRef" value="https://yp-ui.dev" size={140} />
          <Button type="primary" onClick={download}>下载二维码</Button>
        </div>
    </>
  )
}`,
};
