import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Modal } from 'yp-plus'

const open = ref(false);
</script>

<template>
  <div class="demo-row">
    <YpButton @click="open = true">打开对话框</YpButton>
    <YpModal
      v-model="open"
      title="基础对话框"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>这是一段对话框内容，可放置表单或说明文字。</p>
    </YpModal>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Modal } from 'yp-ui'

const open = ref(false);
</script>

<template>
  <div class="demo-row">
    <yp-button @click="open = true">打开对话框</yp-button>
    <yp-modal
      v-model="open"
      title="基础对话框"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>这是一段对话框内容，可放置表单或说明文字。</p>
    </yp-modal>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Modal } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
  ;
  return (
    <>
      <div className="demo-row">
          <Button onClick={() => { open = true }}>打开对话框</Button>
          <Modal
            value={open} onChange={setopen}
            title="基础对话框"
            onOk={() => { open = false }}
            onCancel={() => { open = false }}
          >
            <p>这是一段对话框内容，可放置表单或说明文字。</p>
          </Modal>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Modal } from 'yp-plus'

const footerOpen = ref(false);
const fullOpen = ref(false);
const noMaskClose = ref(false);
</script>

<template>
  <div class="demo-row">
    <YpButton @click="footerOpen = true">自定义页脚</YpButton>
    <YpButton @click="fullOpen = true">全屏</YpButton>
    <YpButton @click="noMaskClose = true">禁止点遮罩关闭</YpButton>
    <YpModal v-model="footerOpen" title="编辑" :width="640">
      <p>内容区域</p>
      <template #footer>
        <YpButton @click="footerOpen = false">关闭</YpButton>
        <YpButton theme="primary" @click="footerOpen = false">保存</YpButton>
      </template>
    </YpModal>
    <YpModal
      v-model="fullOpen"
      title="全屏对话框"
      fullscreen
      @ok="fullOpen = false"
      @cancel="fullOpen = false"
    >
      <p>fullscreen 占满视口。</p>
    </YpModal>
    <YpModal
      v-model="noMaskClose"
      title="需点按钮关闭"
      :mask-closable="false"
      :keyboard="false"
      ok-text="知道了"
      @ok="noMaskClose = false"
      @cancel="noMaskClose = false"
    >
      <p>点击遮罩或按 Esc 不会关闭（演示 maskClosable / keyboard）。</p>
    </YpModal>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Modal } from 'yp-ui'

const footerOpen = ref(false);
const fullOpen = ref(false);
const noMaskClose = ref(false);
</script>

<template>
  <div class="demo-row">
    <yp-button @click="footerOpen = true">自定义页脚</yp-button>
    <yp-button @click="fullOpen = true">全屏</yp-button>
    <yp-button @click="noMaskClose = true">禁止点遮罩关闭</yp-button>
    <yp-modal v-model="footerOpen" title="编辑" :width="640">
      <p>内容区域</p>
      <template #footer>
        <yp-button @click="footerOpen = false">关闭</yp-button>
        <yp-button theme="primary" @click="footerOpen = false">保存</yp-button>
      </template>
    </yp-modal>
    <yp-modal
      v-model="fullOpen"
      title="全屏对话框"
      fullscreen
      @ok="fullOpen = false"
      @cancel="fullOpen = false"
    >
      <p>fullscreen 占满视口。</p>
    </yp-modal>
    <yp-modal
      v-model="noMaskClose"
      title="需点按钮关闭"
      :mask-closable="false"
      :keyboard="false"
      ok-text="知道了"
      @ok="noMaskClose = false"
      @cancel="noMaskClose = false"
    >
      <p>点击遮罩或按 Esc 不会关闭（演示 maskClosable / keyboard）。</p>
    </yp-modal>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Modal } from 'yp-react'

export function Demo() {
  const [footerOpen, setFooterOpen] = useState(false)
const [fullOpen, setFullOpen] = useState(false)
const [noMaskClose, setNoMaskClose] = useState(false)
  ;
  ;
  ;
  return (
    <>
      <div className="demo-row">
          <Button onClick={() => { footerOpen = true }}>自定义页脚</Button>
          <Button onClick={() => { fullOpen = true }}>全屏</Button>
          <Button onClick={() => { noMaskClose = true }}>禁止点遮罩关闭</Button>
          <Modal value={footerOpen} onChange={setfooterOpen} title="编辑" width={640}>
            <p>内容区域</p>
            <>
              <Button onClick={() => { footerOpen = false }}>关闭</Button>
              <Button theme="primary" onClick={() => { footerOpen = false }}>保存</Button>
            </>
          </Modal>
          <Modal
            value={fullOpen} onChange={setfullOpen}
            title="全屏对话框"
            fullscreen
            onOk={() => { fullOpen = false }}
            onCancel={() => { fullOpen = false }}
          >
            <p>fullscreen 占满视口。</p>
          </Modal>
          <Modal
            value={noMaskClose} onChange={setnoMaskClose}
            title="需点按钮关闭"
            maskClosable={false}
            keyboard={false}
            okText="知道了"
            onOk={() => { noMaskClose = false }}
            onCancel={() => { noMaskClose = false }}
          >
            <p>点击遮罩或按 Esc 不会关闭（演示 maskClosable / keyboard）。</p>
          </Modal>
        </div>
    </>
  )
}`,
};
