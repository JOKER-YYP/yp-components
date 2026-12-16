import type { ApiRow } from '../button/api'

export const gridLayoutPropRows: ApiRow[] = [
  {
    name: 'layout / v-model:layout',
    type: 'GridLayoutItem[]',
    defaultValue: '[]',
    description: '布局数据 { i, x, y, w, h }',
    version: '0.1.0',
  },
  {
    name: 'cols',
    type: 'number',
    defaultValue: '12',
    description: '栅格列数',
    version: '0.1.0',
  },
  {
    name: 'rowHeight',
    type: 'number',
    defaultValue: '48',
    description: '单行高度（px）',
    version: '0.1.0',
  },
  {
    name: 'margin',
    type: '[number, number] | number',
    defaultValue: '[16, 16]',
    description: '卡片间距',
    version: '0.1.0',
  },
  {
    name: 'containerPadding',
    type: '[number, number] | number | null',
    defaultValue: '同 margin',
    description: '容器内边距',
    version: '0.1.0',
  },
  {
    name: 'compactType',
    type: "'vertical' | 'horizontal' | null",
    defaultValue: "'vertical'",
    description: '自动压缩方向',
    version: '0.1.0',
  },
  {
    name: 'isDraggable',
    type: 'boolean',
    defaultValue: 'true',
    description: '是否可拖拽',
    version: '0.1.0',
  },
  {
    name: 'isResizable',
    type: 'boolean',
    defaultValue: 'false',
    description: '是否可缩放',
    version: '0.1.0',
  },
  {
    name: 'dragHandle',
    type: 'string',
    defaultValue: "'.yp-grid-item__drag'",
    description: '拖拽手柄选择器；空则整卡可拖',
    version: '0.1.0',
  },
  {
    name: 'preventCollision',
    type: 'boolean',
    defaultValue: 'false',
    description: '禁止重叠移动',
    version: '0.1.0',
  },
  {
    name: 'autoSize',
    type: 'boolean',
    defaultValue: 'true',
    description: '容器高度随布局自适应',
    version: '0.1.0',
  },
]

export const gridItemPropRows: ApiRow[] = [
  {
    name: 'i',
    type: 'string',
    defaultValue: '—',
    description: '与 layout 项对应的唯一 id（必填）',
    version: '0.1.0',
  },
  {
    name: 'x / y / w / h',
    type: 'number',
    defaultValue: '0 / 0 / 1 / 1',
    description: '初始位置与尺寸；优先用 layout',
    version: '0.1.0',
  },
  {
    name: 'minW / minH / maxW / maxH',
    type: 'number',
    defaultValue: '—',
    description: '尺寸约束',
    version: '0.1.0',
  },
  {
    name: 'static',
    type: 'boolean',
    defaultValue: 'false',
    description: '固定不可拖拽',
    version: '0.1.0',
  },
]

export const gridLayoutEventRows: ApiRow[] = [
  {
    name: 'update:layout / layoutChange',
    type: '(layout) => void',
    defaultValue: '—',
    description: '布局变化',
    version: '0.1.0',
  },
  {
    name: 'dragStart / drag / dragEnd',
    type: '(id, layout) => void',
    defaultValue: '—',
    description: '拖拽过程',
    version: '0.1.0',
  },
  {
    name: 'resizeStart / resize / resizeEnd',
    type: '(id, layout) => void',
    defaultValue: '—',
    description: '缩放过程',
    version: '0.1.0',
  },
]