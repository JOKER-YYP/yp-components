<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Length from "./length.vue";
import Variant from "./variant.vue";
import Mask from "./mask.vue";
import Separator from "./separator.vue";
import Validator from "./validator.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  lengthCodes,
  variantCodes,
  maskCodes,
  separatorCodes,
  validatorCodes,
  extraCodes,
} from "./codes";
import { inputOtpPropRows, inputOtpEventRows, inputOtpSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>InputOTP 验证码输入</h1>
    <p class="demo-intro">分格输入一次性验证码。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        支持粘贴、方向键与 Backspace 跨格编辑；填满触发 <code>finish</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="自定义长度">自定义长度</h2>
      <DemoBlock :codes="lengthCodes"><Length /></DemoBlock>
      <h2 id="外观类型">外观类型</h2>
      <p class="demo-note">
        <code>type</code> /
        <code>variant</code>：outlined、filled、underlined、borderless。
      </p>
      <DemoBlock :codes="variantCodes"><Variant /></DemoBlock>
      <h2 id="遮罩">遮罩</h2>
      <p class="demo-note">
        <code>mask</code> 为 boolean 时显示 •；传字符串可自定义遮罩字符（Ant）。
      </p>
      <DemoBlock :codes="maskCodes"><Mask /></DemoBlock>
      <h2 id="分隔符">分隔符</h2>
      <DemoBlock :codes="separatorCodes"><Separator /></DemoBlock>
      <h2 id="输入校验">输入校验</h2>
      <p class="demo-note">
        <code>validator</code> / <code>allowInput</code>；配合
        <code>inputmode</code> 控制移动端键盘。
      </p>
      <DemoBlock :codes="validatorCodes"><Validator /></DemoBlock>
      <h2 id="禁用只读状态">禁用 / 只读 / 状态</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="InputOTP Props" :rows="inputOtpPropRows" />
      <ApiTable title="InputOTP Events" :rows="inputOtpEventRows" />
      <ApiTable title="InputOTP Slots" :rows="inputOtpSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="input-otp-api">InputOTP API</h2>
      <ApiTable title="InputOTP Props" :rows="inputOtpPropRows" />
      <ApiTable title="InputOTP Events" :rows="inputOtpEventRows" />
      <ApiTable title="InputOTP Slots" :rows="inputOtpSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>短信 / 邮箱验证码</li>
        <li>双因子认证（2FA）</li>
        <li>需要分格输入、粘贴与遮罩展示的场景</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>值：<code>v-model</code> / Ant·<code>value</code></li>
        <li>外观：<code>type</code> / <code>variant</code></li>
        <li>校验：<code>validator</code> / <code>allowInput</code></li>
        <li>遮罩：三库 <code>mask</code>（支持自定义字符）</li>
        <li>填满：EP·<code>finish</code> ≈ <code>onChange</code></li>
        <li>
          逐格：<code>onInput</code> ≈ 事件 <code>input</code>（Vue2 为
          <code>input-digits</code>）
        </li>
        <li>只读：EP·<code>readonly</code> / <code>readOnly</code></li>
      </ul>
    </div>
  </div>
</template>
<style scoped>
.component-doc :deep(h1) {
  margin-top: 0;
}
.component-doc :deep(h2) {
  margin-top: 2rem;
  border-top: 0;
}
.demo-note {
  margin: 0 0 12px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
</style>
