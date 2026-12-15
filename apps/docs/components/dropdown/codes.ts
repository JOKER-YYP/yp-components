import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Dropdown } from 'yp-plus'

const options = [
  { label: "选项一", key: "1" },
  { label: "选项二", key: "2" },
  { label: "选项三", key: "3" },
];
function onSelect(key: string | number) {
  console.log(key);
}
</script>

<template>
  <div class="demo-row">
    <YpDropdown :options="options" @select="onSelect">
      <YpButton>悬停下拉</YpButton>
    </YpDropdown>
    <YpDropdown :options="options" placement="bottom-start" @select="onSelect">
      <YpButton>bottom-start</YpButton>
    </YpDropdown>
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
import { Button, Dropdown } from 'yp-ui'

const options = [
  { label: "选项一", key: "1" },
  { label: "选项二", key: "2" },
  { label: "选项三", key: "3" },
];
function onSelect(key: string | number) {
  console.log(key);
}
</script>

<template>
  <div class="demo-row">
    <yp-dropdown :options="options" @select="onSelect">
      <yp-button>悬停下拉</yp-button>
    </yp-dropdown>
    <yp-dropdown :options="options" placement="bottom-start" @select="onSelect">
      <yp-button>bottom-start</yp-button>
    </yp-dropdown>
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
  react: `import { Button, Dropdown } from 'yp-react'

export function Demo() {
  const options = [
    { label: "选项一", key: "1" },
    { label: "选项二", key: "2" },
    { label: "选项三", key: "3" },
  ];
  function onSelect(key: string | number) {
    console.log(key);
  }
  return (
    <>
      <div className="demo-row">
          <Dropdown options={options} onSelect={onSelect}>
            <Button>悬停下拉</Button>
          </Dropdown>
          <Dropdown options={options} placement="bottom-start" onSelect={onSelect}>
            <Button>bottom-start</Button>
          </Dropdown>
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Dropdown } from 'yp-plus'

const actionOptions = [
  { label: "编辑", key: "edit" },
  { label: "复制", key: "copy", disabled: true },
  { label: "删除", key: "del", divided: true, danger: true },
];
</script>

<template>
  <div class="demo-row">
    <YpDropdown :options="actionOptions" trigger="click">
      <YpButton>点击触发</YpButton>
    </YpDropdown>
    <YpDropdown :options="actionOptions" trigger="contextmenu">
      <YpButton>右键触发</YpButton>
    </YpDropdown>
    <YpDropdown :options="actionOptions" disabled>
      <YpButton disabled>禁用</YpButton>
    </YpDropdown>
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
import { Button, Dropdown } from 'yp-ui'

const actionOptions = [
  { label: "编辑", key: "edit" },
  { label: "复制", key: "copy", disabled: true },
  { label: "删除", key: "del", divided: true, danger: true },
];
</script>

<template>
  <div class="demo-row">
    <yp-dropdown :options="actionOptions" trigger="click">
      <yp-button>点击触发</yp-button>
    </yp-dropdown>
    <yp-dropdown :options="actionOptions" trigger="contextmenu">
      <yp-button>右键触发</yp-button>
    </yp-dropdown>
    <yp-dropdown :options="actionOptions" disabled>
      <yp-button disabled>禁用</yp-button>
    </yp-dropdown>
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
  react: `import { Button, Dropdown } from 'yp-react'

export function Demo() {
  const actionOptions = [
    { label: "编辑", key: "edit" },
    { label: "复制", key: "copy", disabled: true },
    { label: "删除", key: "del", divided: true, danger: true },
  ];
  return (
    <>
      <div className="demo-row">
          <Dropdown options={actionOptions} trigger="click">
            <Button>点击触发</Button>
          </Dropdown>
          <Dropdown options={actionOptions} trigger="contextmenu">
            <Button>右键触发</Button>
          </Dropdown>
          <Dropdown options={actionOptions} disabled>
            <Button disabled>禁用</Button>
          </Dropdown>
        </div>
    </>
  )
}`,
};
