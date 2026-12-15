<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Filterable from "./filterable.vue";
import OneWay from "./one-way.vue";
import Multi from "./multi.vue";
import {
  basicCodes,
  extraCodes,
  filterableCodes,
  oneWayCodes,
  multiCodes,
} from "./codes";
import { transferPropRows, transferEventRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Transfer 穿梭框</h1>
    <p class="demo-intro">
      双栏与多级穿梭选择； 常用能力，并支持三列及以上相邻互传。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        <code>dataSource</code> / <code>data</code> /
        <code>options</code> 提供全量数据， <code>v-model</code> 为目标侧 key
        列表；支持项级 <code>disabled</code> 与表头全选。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="可搜索">可搜索</h2>
      <p class="demo-note">
        <code>filterable</code>（<code>showSearch</code> / <code>search</code> /
        <code>source-filterable</code>）。可用 <code>filterMethod</code> /
        <code>filterOption</code> 自定义。
      </p>
      <DemoBlock :codes="filterableCodes"><Filterable /></DemoBlock>
      <h2 id="自定义标题与按钮">自定义标题与按钮</h2>
      <p class="demo-note">
        <code>titles</code> /
        <code>button-texts</code>（<code>operations</code>）；
        <code>target-order</code> 控制目标侧插入顺序。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="单向模式">单向模式</h2>
      <p class="demo-note">
        <code>oneWay</code>（<code>direction="right"</code>）仅保留向右穿梭。
      </p>
      <DemoBlock :codes="oneWayCodes"><OneWay /></DemoBlock>
      <h2 id="多级穿梭">多级穿梭</h2>
      <p class="demo-note">
        <code>titles.length ≥ 3</code> 时启用多列；仅相邻列互传。
        <code>v-model</code> 为 <code>TransferKey[][]</code>，长度 = 列数 − 1
        （第 0 列候选 = 全量 data 中未落入任一目标列的项）。下方展示当前值结构。
      </p>
      <DemoBlock :codes="multiCodes"><Multi /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Transfer Props" :rows="transferPropRows" />
      <ApiTable title="Transfer Events" :rows="transferEventRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="transfer-api">Transfer 穿梭框 API</h2>
      <ApiTable title="Transfer Props" :rows="transferPropRows" />
      <ApiTable title="Transfer Events" :rows="transferEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要在两栏之间批量分配选项</li>
        <li>需要三列及以上流水线分配（候选 → 已选 → 已归档…）</li>
        <li>选项较多，需要搜索或全选辅助</li>
      </ul>
      <h2 id="多级数据结构">多级数据结构</h2>
      <ul>
        <li>两列：<code>TransferKey[]</code>，与一致</li>
        <li>
          多列：<code>TransferKey[][]</code>，<code>value[i]</code> = 第
          <code>i+1</code> 列的 keys
        </li>
        <li>
          第 0 列不单独存储，由 <code>data</code> 减去所有目标列 keys 得到
        </li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          数据：EP·<code>data</code> / <code>dataSource</code> /
          <code>options</code>
        </li>
        <li>
          值：<code>v-model</code> / <code>targetKeys</code> / TD·<code
            >value</code
          >
        </li>
        <li>
          搜索：<code>filterable</code> / <code>showSearch</code> /
          <code>search</code> / 分侧
        </li>
        <li>
          按钮文案：<code>button-texts</code> / <code>operations</code> /
          <code>operation</code>
        </li>
        <li>单向：<code>oneWay</code> / <code>direction="right"</code></li>
        <li>目标排序：<code>target-order</code> / <code>targetSort</code></li>
        <li>
          字段：<code>props</code> / <code>keys</code> / 通用
          <code>fieldNames</code>
        </li>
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
