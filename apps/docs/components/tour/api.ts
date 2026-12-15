import type { ApiRow } from "../button/api";

export const tourPropRows: ApiRow[] = [
  {
    name: "open / modelValue / visible",
    type: "boolean",
    defaultValue: "false",
    description: "是否打开",
    version: "0.1.0",
  },
  {
    name: "current / defaultCurrent",
    type: "number",
    defaultValue: "0",
    description: "当前步骤（受控 / 非受控）",
    version: "0.1.0",
  },
  {
    name: "steps",
    type: "TourStep[]",
    defaultValue: "[]",
    description: "步骤列表",
    version: "0.1.0",
  },
  {
    name: "mask / showOverlay",
    type: "boolean | { color? }",
    defaultValue: "true",
    description: "遮罩",
    version: "0.1.0",
  },
  {
    name: "arrow / showArrow",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示箭头",
    version: "0.1.0",
  },
  {
    name: "placement",
    type: "TourPlacement",
    defaultValue: `'bottom'`,
    description: "默认相对目标位置",
    version: "0.1.0",
  },
  {
    name: "type",
    type: `'default' | 'primary'`,
    defaultValue: `'default'`,
    description: "卡片主题",
    version: "0.1.0",
  },
  {
    name: "mode",
    type: `'popup' | 'dialog'`,
    defaultValue: `'popup'`,
    description: "跟随目标 / 居中弹层",
    version: "0.1.0",
  },
  {
    name: "gap / highlightPadding",
    type: "number | TourGap",
    defaultValue: "6 / 8",
    description: "高亮区间距与圆角",
    version: "0.1.0",
  },
  {
    name: "zIndex",
    type: "number",
    defaultValue: "1001",
    description: "层级",
    version: "0.1.0",
  },
  {
    name: "showClose / closeOnPressEscape / keyboard",
    type: "boolean",
    defaultValue: "true",
    description: "关闭按钮 / ESC / 键盘切换",
    version: "0.1.0",
  },
  {
    name: "targetAreaClickable / disabledInteraction",
    type: "boolean",
    defaultValue: "true / false",
    description: "高亮区是否可点",
    version: "0.1.0",
  },
  {
    name: "hidePrev / hideSkip / hideCounter",
    type: "boolean",
    defaultValue: "false",
    description: "隐藏上一步 / 跳过 / 计数",
    version: "0.1.0",
  },
  {
    name: "scrollIntoViewOptions",
    type: "boolean | ScrollIntoViewOptions",
    defaultValue: "true",
    description: "滚动目标入视口",
    version: "0.1.0",
  },
];

export const tourStepPropRows: ApiRow[] = [
  {
    name: "target / element",
    type: "string | HTMLElement | (() => HTMLElement)",
    defaultValue: "—",
    description: "目标节点；空则居中",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "string",
    defaultValue: "—",
    description: "标题",
    version: "0.1.0",
  },
  {
    name: "description / body",
    type: "string",
    defaultValue: "—",
    description: "描述",
    version: "0.1.0",
  },
  {
    name: "placement / mask / type / arrow / cover / mode",
    type: "—",
    defaultValue: "继承 Tour",
    description: "步骤级覆盖项",
    version: "0.1.0",
  },
  {
    name: "nextButtonProps / prevButtonProps",
    type: "{ children?, disabled? }",
    defaultValue: "—",
    description: "按钮文案与禁用",
    version: "0.1.0",
  },
];

export const tourEventRows: ApiRow[] = [
  {
    name: "update:open / update:modelValue / update:visible",
    type: "(open) => void",
    defaultValue: "—",
    description: "开关变化",
    version: "0.1.0",
  },
  {
    name: "update:current / change",
    type: "(current) => void",
    defaultValue: "—",
    description: "步骤变化",
    version: "0.1.0",
  },
  {
    name: "close / finish / skip",
    type: "() => void",
    defaultValue: "—",
    description: "关闭 / 完成 / 跳过",
    version: "0.1.0",
  },
  {
    name: "nextStepClick / prevStepClick",
    type: "() => void",
    defaultValue: "—",
    description: "下一步 / 上一步点击",
    version: "0.1.0",
  },
];

export const tourSlotRows: ApiRow[] = [
  {
    name: "indicators",
    type: "{ current, total }",
    defaultValue: "—",
    description: "自定义指示器",
    version: "0.1.0",
  },
];
