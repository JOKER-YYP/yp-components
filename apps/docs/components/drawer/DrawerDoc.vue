<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Operation from "./operation.vue";
import NoMask from "./no-mask.vue";
import Placement from "./placement.vue";
import Size from "./size.vue";
import Mode from "./mode.vue";
import Attached from "./attached.vue";
import Custom from "./custom.vue";
import Destroy from "./destroy.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  operationCodes,
  noMaskCodes,
  placementCodes,
  sizeCodes,
  modeCodes,
  attachedCodes,
  customCodes,
  destroyCodes,
  extraCodes,
} from "./codes";
import { drawerPropRows, drawerEventRows, drawerSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Drawer 抽屉</h1>
    <p class="demo-intro">
      抽屉常通过单击临近按钮打开，从屏幕边缘滑入的浮层面板。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">可查看的抽屉</h2>
      <p class="demo-note">
        承载展示性信息；页面空间有限时可用抽屉扩展内容区。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="可操作的抽屉">可操作的抽屉</h2>
      <p class="demo-note">在抽屉中承载需要编辑或操作的表单。</p>
      <DemoBlock :codes="operationCodes"><Operation /></DemoBlock>
      <h2 id="不显示蒙层">不显示蒙层</h2>
      <p class="demo-note">
        通过 <code>mask</code> / <code>showOverlay</code> 控制是否显示蒙层。
      </p>
      <DemoBlock :codes="noMaskCodes"><NoMask /></DemoBlock>
      <h2 id="不同位置">不同位置</h2>
      <p class="demo-note">
        通过 <code>placement</code> 控制方向；也支持 <code>direction</code>
      </p>
      <DemoBlock :codes="placementCodes"><Placement /></DemoBlock>
      <h2 id="不同尺寸">不同尺寸</h2>
      <p class="demo-note">
        通过 <code>size</code> 控制宽度/高度：预设 small / medium /
        large，或数值、px、百分比。
      </p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="弹出模式">弹出模式抽屉</h2>
      <p class="demo-note">
        支持覆盖（overlay）及推开内容区（push）；整页 push 需设置
        <code>attach="body"</code>
      </p>
      <DemoBlock :codes="modeCodes"><Mode /></DemoBlock>
      <h2 id="父元素内抽屉">渲染在当前父元素</h2>
      <p class="demo-note">
        <code>showInAttachedElement</code> +
        <code>attach</code> 指定父容器；父元素需 <code>position: relative</code>
      </p>
      <DemoBlock :codes="attachedCodes"><Attached /></DemoBlock>
      <h2 id="自定义头尾">自定义头部和底部</h2>
      <p class="demo-note">
        使用 <code>header</code> / <code>footer</code> 插槽，或
        <code>okText</code> / <code>cancelText</code>；可用
        <code>withHeader</code> 隐藏头部。
      </p>
      <DemoBlock :codes="customCodes"><Custom /></DemoBlock>
      <h2 id="关闭时销毁">关闭时销毁</h2>
      <p class="demo-note">
        <code>destroyOnClose</code> 在关闭动画结束后从页面节点销毁内容。
      </p>
      <DemoBlock :codes="destroyCodes"><Destroy /></DemoBlock>
      <h2 id="关闭与加载">关闭行为与 loading</h2>
      <p class="demo-note">maskClosable / keyboard、confirmLoading。</p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Drawer Props" :rows="drawerPropRows" />
      <ApiTable title="Drawer Events" :rows="drawerEventRows" />
      <ApiTable title="Drawer Slots" :rows="drawerSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="drawer-api">Drawer API</h2>
      <ApiTable title="Drawer Props" :rows="drawerPropRows" />
      <ApiTable title="Drawer Events" :rows="drawerEventRows" />
      <ApiTable title="Drawer Slots" :rows="drawerSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>复杂表单或详情在侧边临时展示，不打断主流程</li>
        <li>多级详情浏览、筛选面板等</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          显示：<code>open</code> / EP·<code>visible</code> /
          <code>show</code> / <code>v-model</code>
        </li>
        <li>
          方向：Ant·TD·<code>placement</code> /
          <code>direction</code>（rtl/ltr/ttb/btt）
        </li>
        <li>
          尺寸：Ant·<code>size</code> 预设（small/medium/large）/
          <code>size</code> 宽高字符串
        </li>
        <li>
          展开方式：<code>mode</code>（overlay / push）+ <code>attach</code>
        </li>
        <li>
          蒙层：<code>mask</code> / <code>showOverlay</code> /
          <code>modal</code>
        </li>
        <li>
          遮罩关闭：<code>maskClosable</code> /
          <code>close-on-click-modal</code>
        </li>
        <li>
          Esc：<code>keyboard</code> / <code>close-on-press-escape</code> /
          <code>closeOnEsc</code>
        </li>
        <li>头部：<code>with-header</code> / <code>header</code></li>
        <li>
          关闭按钮：<code>closable</code> / <code>show-close</code> /
          <code>closeBtn</code>
        </li>
      </ul>
      <h2 id="说明">说明</h2>
      <ul>
        <li>push 通过对挂载父节点设置 margin 推开内容。</li>
        <li>暂未提供 sizeDraggable、插件式调用。</li>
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
  margin: 0.5rem 0 1rem;
  color: var(--vp-c-text-2, #666);
  font-size: 14px;
}
</style>
