<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import { basicCodes } from './codes'
import { checkCardPropRows, checkCardGroupPropRows } from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>CheckCard 可选卡片</h1>
    <p class="demo-intro">套餐、权限、模板选择等场景的可选卡片，支持单选 / 多选。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <ApiTable title="CheckCard Props" :rows="checkCardPropRows" />
      <ApiTable title="CheckCardGroup Props" :rows="checkCardGroupPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <ul>
        <li>放在 CheckCardGroup 内用 value 标识选项</li>
        <li>多选时 v-model 为数组</li>
      </ul>
    </div>
  </div>
</template>
