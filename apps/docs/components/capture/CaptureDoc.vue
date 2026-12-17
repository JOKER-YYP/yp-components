<script setup lang="ts">
import { ref } from 'vue'
import ComponentTabs from '../../.vitepress/theme/components/ComponentTabs.vue'
import DemoBlock from '../../.vitepress/theme/components/DemoBlock.vue'
import ApiTable from '../../.vitepress/theme/components/ApiTable.vue'
import Basic from './basic.vue'
import Action from './action.vue'
import Pick from './pick.vue'
import Branded from './branded.vue'
import { basicCodes, actionCodes, pickCodes, brandedCodes } from './codes'
import {
  capturePropRows,
  captureEventRows,
  captureSlotRows,
  captureExposeRows,
} from './api'

const tab = ref<'demo' | 'api' | 'guide'>('demo')
</script>

<template>
  <div class="component-doc">
    <h1>Capture 长图容器</h1>
    <p class="demo-intro">
      包裹任意内容并导出为完整长图（PNG/JPEG）。支持整页导出，以及类似 QQ
      聊天的多选消息拼接长图。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        通过 <code>ref.download()</code> 导出；工具栏可加
        <code>data-yp-capture-ignore</code> 避免进入截图。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>

      <h2 id="内置按钮">内置导出按钮</h2>
      <p class="demo-desc">
        <code>show-action</code> 开启后显示内置按钮，也可通过
        <code>#action</code> 插槽自定义。
      </p>
      <DemoBlock :codes="actionCodes"><Action /></DemoBlock>

      <h2 id="多选拼接">多选拼接（聊天场景）</h2>
      <p class="demo-desc">
        <code>mode="pick"</code> 后，给消息节点加
        <code>data-yp-capture-item</code> /
        <code>data-yp-capture-key</code>，点击多选，再导出为纵向拼接长图。
      </p>
      <DemoBlock :codes="pickCodes"><Pick /></DemoBlock>

      <h2 id="头尾插槽">Header / Footer 插槽</h2>
      <p class="demo-desc">
        可选 <code>#header</code> / <code>#footer</code>，默认不使用。
        <code>full</code> 模式随整页导出；
        <code>pick</code> 模式会夹在所选条目上下（适合 AI 分享图加品牌与二维码）。
      </p>
      <DemoBlock :codes="brandedCodes"><Branded /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="capture-api">Capture API</h2>
      <ApiTable title="Capture Props" :rows="capturePropRows" />
      <ApiTable title="Capture Events" :rows="captureEventRows" />
      <ApiTable title="Capture Slots" :rows="captureSlotRows" />
      <ApiTable title="Capture Exposes" :rows="captureExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>海报、分享卡片、报表等需要整页长图导出</li>
        <li>聊天 / 列表多选若干条后拼成一张长图转发</li>
        <li>分享图需要顶部品牌栏、底部二维码 / 广告时用 header、footer 插槽</li>
        <li>希望业务侧只写内容，导出能力由容器统一提供</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>跨域图片需可 CORS，否则可能空白</li>
        <li><code>position: fixed</code> / 部分特殊滤镜可能有偏差</li>
        <li>超长内容会按完整高度栅格化，极大高度时注意内存</li>
        <li>不希望进入截图的节点加 <code>data-yp-capture-ignore</code></li>
        <li>
          pick 模式会克隆已选节点到离屏容器再截图，复杂绝对定位布局可能需自行约束宽度
        </li>
        <li>
          <code>#header</code> / <code>#footer</code> 不传则不渲染；pick 拼接时会自动夹在条目上下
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
.demo-desc {
  margin: 0 0 12px;
  font-size: 14px;
  color: var(--yp-color-text-secondary, #5c6778);
  line-height: 1.6;
}
.demo-desc code {
  font-size: 13px;
}
</style>
