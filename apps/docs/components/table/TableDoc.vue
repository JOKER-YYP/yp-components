<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Size from "./size.vue";
import Stripe from "./stripe.vue";
import SortSelect from "./sort-select.vue";
import PaginationDemo from "./pagination.vue";
import Loading from "./loading.vue";
import Filter from "./filter.vue";
import Fixed from "./fixed.vue";
import Expand from "./expand.vue";
import Tree from "./tree.vue";
import Summary from "./summary.vue";
import Span from "./span.vue";
import Group from "./group.vue";
import Resize from "./resize.vue";
import MultiSort from "./multi-sort.vue";
import Virtual from "./virtual.vue";
import DragSort from "./drag-sort.vue";
import Editable from "./editable.vue";
import {
  basicCodes,
  sizeCodes,
  stripeCodes,
  sortSelectCodes,
  paginationCodes,
  loadingCodes,
  filterCodes,
  fixedCodes,
  expandCodes,
  treeCodes,
  summaryCodes,
  spanCodes,
  groupCodes,
  resizeCodes,
  multiSortCodes,
  virtualCodes,
  dragSortCodes,
  editableCodes,
} from "./codes";
import {
  tablePropRows,
  tableColumnPropRows,
  tableEventRows,
  tableMethodRows,
  tableSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Table 表格</h1>
    <p class="demo-intro">展示行列结构化数据。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        默认 medium、仅横向底部分割线（无列竖线）、表头字重 500；
        <code>single-line=false</code> 时才显示 1px 列竖线，<code
          >bordered</code
        >
        仅加外框。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <p class="demo-note">
        <code>small</code> / <code>medium</code>（默认）/
        <code>large</code>；亦支持 <code>sm</code> / <code>md</code> /
        <code>lg</code>。large 与 medium 的 padding 同为 12px，large 字号为
        15px。
      </p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="斑马纹">斑马纹 / 边框</h2>
      <p class="demo-note">
        <code>stripe</code> / <code>border</code>；列字段亦支持
        <code>label</code> + <code>prop</code>
      </p>
      <DemoBlock :codes="stripeCodes"><Stripe /></DemoBlock>
      <h2 id="排序选择">排序 / 多选 / 序号</h2>
      <p class="demo-note">
        <code>sortable</code> / <code>sorter</code>；<code>rowSelection</code>
        或列 <code>type="selection"</code>；列 <code>type="index"</code>
      </p>
      <DemoBlock :codes="sortSelectCodes"><SortSelect /></DemoBlock>
      <h2 id="筛选">筛选</h2>
      <p class="demo-note">
        列 <code>filters</code>（<code>filterOptions</code>）+
        <code>filterMethod</code> / <code>onFilter</code>
      </p>
      <DemoBlock :codes="filterCodes"><Filter /></DemoBlock>
      <h2 id="固定列">固定列</h2>
      <p class="demo-note">
        列 <code>fixed</code> + <code>scroll</code>；表头在
        <code>scroll.y</code> / <code>sticky</code> 时吸顶。
      </p>
      <DemoBlock :codes="fixedCodes"><Fixed /></DemoBlock>
      <h2 id="展开行">展开行</h2>
      <p class="demo-note">
        列 <code>type="expand"</code> 或 <code>expandable</code>；插槽
        <code>expandedRow</code> / React <code>expandedRowRender</code>。
        展开区可放任意内容，包括再嵌套一张 <code>YpTable</code>。 嵌套数据勿放在
        <code>children</code> 字段（会被主表识别为树形子行），请用如
        <code>contacts</code> 等其它字段名。
      </p>
      <DemoBlock :codes="expandCodes"><Expand /></DemoBlock>
      <h2 id="分页">分页与滚动</h2>
      <p class="demo-note">
        Ant·<code>pagination</code>；<code>max-height</code> 固定表头滚动。
      </p>
      <DemoBlock :codes="paginationCodes"><PaginationDemo /></DemoBlock>
      <h2 id="加载">加载与空状态</h2>
      <DemoBlock :codes="loadingCodes"><Loading /></DemoBlock>
      <h2 id="树形数据">树形数据</h2>
      <p class="demo-note">
        行内 <code>children</code>（<code>tree-props</code> /
        同名字段）；首列缩进展开； <code>defaultExpandAllRows</code> 默认展开。
      </p>
      <DemoBlock :codes="treeCodes"><Tree /></DemoBlock>
      <h2 id="合计行">合计行</h2>
      <p class="demo-note">
        <code>show-summary</code> / <code>sum-text</code>；亦可
        <code>summaryMethod</code> / <code>summary</code> 自定义。
      </p>
      <DemoBlock :codes="summaryCodes"><Summary /></DemoBlock>
      <h2 id="合并单元格">合并单元格</h2>
      <p class="demo-note">
        <code>span-method</code>；返回 <code>{ rowspan, colspan }</code> 或
        <code>[r, c]</code>
      </p>
      <DemoBlock :codes="spanCodes"><Span /></DemoBlock>
      <h2 id="分组表头">分组表头</h2>
      <p class="demo-note">
        列配置 <code>children</code> 嵌套；Ant·EP·多列表头分组。
      </p>
      <DemoBlock :codes="groupCodes"><Group /></DemoBlock>
      <h2 id="列宽拖拽">列宽拖拽</h2>
      <p class="demo-note">
        <code>bordered</code> 开启后表头可拖拽列宽；列
        <code>resizable: false</code> 禁用；触发 <code>headerDragend</code>
      </p>
      <DemoBlock :codes="resizeCodes"><Resize /></DemoBlock>
      <h2 id="多列排序">多列排序</h2>
      <p class="demo-note">
        列 <code>sorter: { compare, multiple }</code>；<code>multiple</code>
        越小优先级越高，可叠加多列排序。
      </p>
      <DemoBlock :codes="multiSortCodes"><MultiSort /></DemoBlock>
      <h2 id="虚拟滚动">虚拟表格</h2>
      <p class="demo-note">
        <code>virtual</code> / <code>virtualTable</code> /
        <code>virtualScroll</code>；配合
        <code>scroll.y</code> 或
        <code>max-height</code>；<code>rowHeight</code>、<code>threshold</code>
        控制行高与开启阈值。未指定高度时默认视口 400px。
      </p>
      <DemoBlock :codes="virtualCodes"><Virtual /></DemoBlock>
      <h2 id="拖拽排序">拖拽排序</h2>
      <p class="demo-note">
        <code>dragSort="row-handler"</code> 自动手柄列；列
        <code>drag: true</code> 自定义手柄；
        <code>dragSort="col"</code> 表头列拖拽；事件 <code>dragSort</code> /
        <code>onDragSort</code>
      </p>
      <DemoBlock :codes="dragSortCodes"><DragSort /></DemoBlock>
      <h2 id="可编辑单元格">可编辑单元格</h2>
      <p class="demo-note">
        列 <code>editable</code>；双击进入编辑；<code>editChange</code> /
        <code>components.body.cell</code> 自定义编辑态。
      </p>
      <DemoBlock :codes="editableCodes"><Editable /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="table-api">Table API</h2>
      <ApiTable title="Table Props" :rows="tablePropRows" />
      <ApiTable title="Column" :rows="tableColumnPropRows" />
      <ApiTable title="Events" :rows="tableEventRows" />
      <ApiTable title="Methods" :rows="tableMethodRows" />
      <ApiTable title="Slots" :rows="tableSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>结构化列表、后台管理表格</li>
        <li>需要排序、筛选、多选、分页、固定列、展开行等常见能力</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>数据：<code>dataSource</code>；EP·TD·<code>data</code></li>
        <li>边框：<code>bordered</code>；<code>border</code></li>
        <li>
          列字段：<code>dataIndex</code>；<code>prop</code>；<code>colKey</code>；<code
            >key</code
          >
        </li>
        <li>列标题：Ant·Naive·<code>title</code>；<code>label</code></li>
        <li>排序：<code>sortable</code>；Ant·<code>sorter</code></li>
        <li>
          筛选：<code>filters</code> + <code>filter-method</code>；<code
            >onFilter</code
          >
        </li>
        <li>展开：<code>expandable</code>；列 <code>type="expand"</code></li>
        <li>
          树形：行 <code>children</code>；<code>tree-props</code> /
          <code>lazy</code> + <code>load</code>
        </li>
        <li>合计：<code>show-summary</code>；<code>summary</code> 行</li>
        <li>合并：<code>span-method</code></li>
        <li>多列排序：<code>sorter.multiple</code></li>
      </ul>
      <h2 id="能力分级">能力分级（A / B / C）</h2>
      <p>
        当前文档示例与实现覆盖
        <strong>A 档</strong>（基础展示、排序筛选、选择、分页）、
        <strong>B 档</strong
        >（固定列、展开行、树形、合计、合并、分组表头、列宽拖拽、多列排序）与
        <strong>C 档</strong>（虚拟滚动、行 / 列拖拽排序、可编辑单元格与
        <code>components</code> 覆写）。
      </p>
      <ul>
        <li>
          <strong>C · 虚拟滚动</strong>：<code>virtual</code> +
          纵向滚动；大数据量仅渲染可视区
        </li>
        <li>
          <strong>C · 拖拽</strong>：<code>dragSort</code> 行手柄 / 整行 /
          列拖拽；<code>scrollToRow</code> 定位
        </li>
        <li>
          <strong>C · 可编辑</strong>：列
          <code>editable</code>、<code>editableRowKeys</code>；<code
            >editChange</code
          >
          事件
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
  margin: 0.5rem 0 1rem;
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 14px;
}
</style>
