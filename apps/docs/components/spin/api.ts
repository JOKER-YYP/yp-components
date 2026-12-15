import type { ApiRow } from "../button/api";

export const spinPropRows: ApiRow[] = [
  {
    name: "spinning / loading / show",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示",
    version: "0.1.0",
  },
  {
    name: "delay",
    type: "number",
    defaultValue: "0",
    description: "延迟显示（ms），防闪烁",
    version: "0.1.0",
  },
  {
    name: "size",
    type: "sm | md | lg | small | medium | large | number",
    defaultValue: "md",
    description: "尺寸；number 为自定义 px",
    version: "0.1.0",
  },
  {
    name: "tip / text / description",
    type: "string",
    defaultValue: "—",
    description: "文案",
    version: "0.1.0",
  },
  {
    name: "fullscreen",
    type: "boolean",
    defaultValue: "false",
    description: "全屏遮罩",
    version: "0.1.0",
  },
  {
    name: "lock / preventScrollThrough",
    type: "boolean",
    defaultValue: "false",
    description: "全屏时锁定滚动",
    version: "0.1.0",
  },
  {
    name: "showOverlay",
    type: "boolean",
    defaultValue: "true",
    description: "嵌套内容时是否显示遮罩背景",
    version: "0.1.0",
  },
  {
    name: "background",
    type: "string",
    defaultValue: "—",
    description: "遮罩背景色",
    version: "0.1.0",
  },
  {
    name: "inheritColor",
    type: "boolean",
    defaultValue: "false",
    description: "指示符继承文字颜色",
    version: "0.1.0",
  },
  {
    name: "indicator",
    type: "boolean | VNode | ReactNode | Component",
    defaultValue: "true",
    description: "false 隐藏；可自定义指示符",
    version: "0.1.0",
  },
  {
    name: "percent",
    type: "number | 'auto'",
    defaultValue: "—",
    description: "进度环",
    version: "0.1.0",
  },
  {
    name: "wrapperClassName / contentClass / className / customClass",
    type: "string",
    defaultValue: "—",
    description: "自定义 class",
    version: "0.1.0",
  },
  {
    name: "zIndex",
    type: "number",
    defaultValue: "2000",
    description: "全屏层级",
    version: "0.1.0",
  },
];

export const spinSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "被包裹内容",
    version: "0.1.0",
  },
  {
    name: "indicator / icon",
    type: "slot",
    defaultValue: "—",
    description: "自定义指示符",
    version: "0.1.0",
  },
  {
    name: "tip / description",
    type: "slot",
    defaultValue: "—",
    description: "自定义文案",
    version: "0.1.0",
  },
];

export const spinMethodRows: ApiRow[] = [
  {
    name: "Spin.service / Loading / $loading",
    type: "(options) => { close, update }",
    defaultValue: "—",
    description: "命令式加载；全屏单例 Loading.service）",
    version: "0.1.0",
  },
  {
    name: "Spin.config / Spin.destroy",
    type: "fn",
    defaultValue: "—",
    description: "全局默认配置 / 关闭全屏服务实例",
    version: "0.1.0",
  },
];

export const spinServicePropRows: ApiRow[] = [
  {
    name: "target",
    type: "string | HTMLElement",
    defaultValue: "document.body",
    description: "挂载节点",
    version: "0.1.0",
  },
  {
    name: "body",
    type: "boolean",
    defaultValue: "false",
    description: "挂到 body",
    version: "0.1.0",
  },
  {
    name: "beforeClose / closed / onClose",
    type: "Function",
    defaultValue: "—",
    description: "关闭拦截与回调；beforeClose 返回 false 阻止关闭",
    version: "0.1.0",
  },
];
