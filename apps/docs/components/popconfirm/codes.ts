import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Popconfirm } from 'yp-plus'

function onOk() {}
</script>

<template>
  <div class="demo-row">
    <YpPopconfirm title="确定删除这条记录？" @confirm="onOk">
      <YpButton theme="danger">删除</YpButton>
    </YpPopconfirm>
    <YpPopconfirm content="TD content 别名" @confirm="onOk">
      <YpButton>content</YpButton>
    </YpPopconfirm>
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
import { Button, Popconfirm } from 'yp-ui'

function onOk() {}
</script>

<template>
  <div class="demo-row">
    <yp-popconfirm title="确定删除这条记录？" @confirm="onOk">
      <yp-button theme="danger">删除</yp-button>
    </yp-popconfirm>
    <yp-popconfirm content="TD content 别名" @confirm="onOk">
      <yp-button>content</yp-button>
    </yp-popconfirm>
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
  react: `import { Button, Popconfirm } from 'yp-react'

export function Demo() {
  function onOk() {}
  return (
    <>
      <div className="demo-row">
          <Popconfirm title="确定删除这条记录？" onConfirm={onOk}>
            <Button theme="danger">删除</Button>
          </Popconfirm>
          <Popconfirm content="TD content 别名" onConfirm={onOk}>
            <Button>content</Button>
          </Popconfirm>
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Popconfirm } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpPopconfirm
      title="提交审核？"
      description="提交后将进入审批流程，不可撤销"
      placement="bottom"
      ok-text="提交"
      cancel-text="算了"
    >
      <YpButton theme="primary">描述与文案</YpButton>
    </YpPopconfirm>
    <YpPopconfirm title="危险操作" theme="danger" confirm-button-text="删除">
      <YpButton theme="danger">危险主题</YpButton>
    </YpPopconfirm>
    <YpPopconfirm title="仅确认" :show-cancel="false" positive-text="知道了">
      <YpButton>隐藏取消</YpButton>
    </YpPopconfirm>
    <YpPopconfirm title="禁用态" disabled>
      <YpButton disabled>禁用</YpButton>
    </YpPopconfirm>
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
import { Button, Popconfirm } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-popconfirm
      title="提交审核？"
      description="提交后将进入审批流程，不可撤销"
      placement="bottom"
      ok-text="提交"
      cancel-text="算了"
    >
      <yp-button theme="primary">描述与文案</yp-button>
    </yp-popconfirm>
    <yp-popconfirm title="危险操作" theme="danger" confirm-button-text="删除">
      <yp-button theme="danger">危险主题</yp-button>
    </yp-popconfirm>
    <yp-popconfirm title="仅确认" :show-cancel="false" positive-text="知道了">
      <yp-button>隐藏取消</yp-button>
    </yp-popconfirm>
    <yp-popconfirm title="禁用态" disabled>
      <yp-button disabled>禁用</yp-button>
    </yp-popconfirm>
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
  react: `import { Button, Popconfirm } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Popconfirm
            title="提交审核？"
            description="提交后将进入审批流程，不可撤销"
            placement="bottom"
            okText="提交"
            cancelText="算了"
          >
            <Button theme="primary">描述与文案</Button>
          </Popconfirm>
          <Popconfirm title="危险操作" theme="danger" confirmButtonText="删除">
            <Button theme="danger">危险主题</Button>
          </Popconfirm>
          <Popconfirm title="仅确认" showCancel={false} positiveText="知道了">
            <Button>隐藏取消</Button>
          </Popconfirm>
          <Popconfirm title="禁用态" disabled>
            <Button disabled>禁用</Button>
          </Popconfirm>
        </div>
    </>
  )
}`,
};
