<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Align from "./align.vue";
import Layout from "./layout.vue";
import Status from "./status.vue";
import Reset from "./reset.vue";
import Disabled from "./disabled.vue";
import Extra from "./extra.vue";
import Config from "./config.vue";
import Advanced from "./advanced.vue";
import {
  basicCodes,
  alignCodes,
  layoutCodes,
  statusCodes,
  resetCodes,
  disabledCodes,
  extraCodes,
} from "./codes";
import { configCodes, advancedCodes } from "./config-codes";
import {
  formPropRows,
  formEventRows,
  formMethodRows,
  formRuleRows,
  formItemPropRows,
  formItemSlotRows,
  formItemMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Form 表单</h1>
    <p class="demo-intro">
      用以收集、校验和提交数据，常与 Input、Select、Radio、Checkbox、Switch
      等组合使用。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="典型表单">典型表单</h2>
      <p class="demo-note">
        水平布局 + 校验规则 + 冒号 + 状态图标，覆盖登录/报名等常见场景（
        典型表单）。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="对齐方式">对齐方式</h2>
      <p class="demo-note">
        通过 <code>labelAlign</code> /
        <code>labelPosition</code>
        切换左对齐、右对齐、顶部对齐（<code>labelAlign</code>）。
      </p>
      <DemoBlock :codes="alignCodes"><Align /></DemoBlock>
      <h2 id="布局类型">布局类型</h2>
      <p class="demo-note">
        <code>layout</code>：<code>horizontal</code> / <code>vertical</code> /
        <code>inline</code>（亦可用 <code>inline</code> 布尔）。
      </p>
      <DemoBlock :codes="layoutCodes"><Layout /></DemoBlock>
      <h2 id="校验状态">校验状态</h2>
      <p class="demo-note">
        FormItem <code>status</code>（error / warning / success）+
        <code>statusIcon</code> / <code>hasFeedback</code>；
        <code>successBorder</code> 控制成功绿边；<code>tips</code> /
        <code>help</code> 展示提示。
      </p>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
      <h2 id="重置功能">重置功能</h2>
      <p class="demo-note">
        <code>resetType</code>：<code>initial</code> 回到初始值，<code
          >empty</code
        >
        清空； 支持 <code>resetFields(name)</code> 重置指定字段。
      </p>
      <DemoBlock :codes="resetCodes"><Reset /></DemoBlock>
      <h2 id="校验规则">校验规则 / 方法</h2>
      <p class="demo-note">
        规则类型、自定义 async validator，以及 <code>validate</code> /
        <code>validateOnly</code> / <code>submit</code> /
        <code>scrollToField</code> / <code>setInitialValues</code>
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="禁用只读">禁用 / 只读</h2>
      <p class="demo-note">
        Form 级 <code>disabled</code>、<code>readonly</code> 向下透传给 Input /
        Radio / Checkbox / Switch 等。
      </p>
      <DemoBlock :codes="disabledCodes"><Disabled /></DemoBlock>
      <h2 id="尺寸配置">尺寸与综合配置</h2>
      <p class="demo-note">
        <code>size</code>
        下发、<code>hideRequiredAsterisk</code>、<code>inlineMessage</code>、<code
          >colon</code
        >
        等可交互开关。
      </p>
      <DemoBlock :codes="configCodes"><Config /></DemoBlock>
      <h2 id="表单项高级">FormItem 高级</h2>
      <p class="demo-note">
        <code>tooltip</code>、<code>error</code>、<code>hidden</code>、<code
          >noStyle</code
        >
        等单项能力。
      </p>
      <DemoBlock :codes="advancedCodes"><Advanced /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="form-api">Form API</h2>
      <ApiTable title="Form Props" :rows="formPropRows" />
      <ApiTable title="Form Events" :rows="formEventRows" />
      <ApiTable title="Form Methods" :rows="formMethodRows" />
      <ApiTable title="FormRule" :rows="formRuleRows" />
      <ApiTable title="FormItem Props" :rows="formItemPropRows" />
      <ApiTable title="FormItem Methods" :rows="formItemMethodRows" />
      <ApiTable title="FormItem Slots" :rows="formItemSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要收集用户输入数据时</li>
        <li>需要对输入数据进行校验时</li>
        <li>需要将数据提交到服务端时</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li><code>model</code> ≡ <code>data</code>（TD）</li>
        <li>
          <code>name</code> ≡ <code>prop</code>（EP）≡
          <code>path</code>（Naive）
        </li>
        <li>
          <code>labelAlign</code> / <code>labelPosition</code> ≡
          <code>labelAlign</code>（left / right / top）
        </li>
        <li>
          <code>showErrorMessage</code> ≡ <code>showMessage</code> ≡
          <code>showFeedback</code>
        </li>
        <li>
          <code>tips</code> ≡ <code>help</code>；<code>status</code> ≡
          <code>validateStatus</code>
        </li>
        <li>
          <code>resetType</code>：<code>empty</code> |
          <code>initial</code>（TD）
        </li>
        <li>
          <code>statusIcon</code> /
          <code>hasFeedback</code>；<code>successBorder</code>（TD）
        </li>
        <li>尺寸继承：控件自身 &gt; FormItem.size &gt; Form.size</li>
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
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
  line-height: 1.6;
}
</style>
