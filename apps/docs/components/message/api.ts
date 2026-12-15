import type { ApiRow } from "../button/api";

export const messagePropRows: ApiRow[] = [
  {
    name: "content / message",
    type: "string",
    defaultValue: "—",
    description: "内容；亦用 message",
    version: "0.1.0",
  },
  {
    name: "type / theme / status",
    type: "info | success | warning | danger | error | primary | loading",
    defaultValue: "info",
    description: "类型；error→danger",
    version: "0.1.0",
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "3000",
    description: "自动关闭（ms），0 不关闭",
    version: "0.1.0",
  },
  {
    name: "closable / showClose / closeBtn",
    type: "boolean",
    defaultValue: "false",
    description: "显示关闭按钮",
    version: "0.1.0",
  },
  {
    name: "placement",
    type: "top | topLeft | topRight | bottom | bottomLeft | bottomRight | center",
    defaultValue: "top",
    description: "弹出位置",
    version: "0.1.0",
  },
  {
    name: "offset / top",
    type: "number",
    defaultValue: "16",
    description: "距视口边缘偏移（px）",
    version: "0.1.0",
  },
  {
    name: "key",
    type: "string | number",
    defaultValue: "auto",
    description: "唯一标识；相同 key 会更新同一条",
    version: "0.1.0",
  },
  {
    name: "pauseOnHover / keepAliveOnHover",
    type: "boolean",
    defaultValue: "true",
    description: "悬停时暂停自动关闭",
    version: "0.1.0",
  },
  {
    name: "icon / showIcon",
    type: "boolean | string | VNode | ReactNode | Component",
    defaultValue: "true",
    description: "true 内置 SVG；false 隐藏；string/节点/组件为自定义图标",
    version: "0.1.0",
  },
  {
    name: "variant / plain",
    type: "filled | plain | boolean",
    defaultValue: "filled",
    description: "filled 浅色底（默认）；plain 白底描边",
    version: "0.1.0",
  },
  {
    name: "className / customClass",
    type: "string",
    defaultValue: "—",
    description: "自定义 class",
    version: "0.1.0",
  },
  {
    name: "onClose",
    type: "() => void",
    defaultValue: "—",
    description: "关闭回调",
    version: "0.1.0",
  },
];

export const messageMethodRows: ApiRow[] = [
  {
    name: "Message(content | config)",
    type: "() => close",
    defaultValue: "—",
    description: "默认 info；支持对象参数",
    version: "0.1.0",
  },
  {
    name: "Message.success / info / warning / error / loading / primary",
    type: "(content | config) => close",
    defaultValue: "—",
    description: "快捷方法；error 映射 danger",
    version: "0.1.0",
  },
  {
    name: "Message.open(config)",
    type: "() => close",
    defaultValue: "—",
    description: "完整配置",
    version: "0.1.0",
  },
  {
    name: "Message.closeAll / destroy",
    type: "() => void",
    defaultValue: "—",
    description: "关闭全部",
    version: "0.1.0",
  },
  {
    name: "Message.config",
    type: "(cfg) => void",
    defaultValue: "—",
    description:
      "全局配置：duration / maxCount / placement / offset / pauseOnHover / variant / plain",
    version: "0.1.0",
  },
];
