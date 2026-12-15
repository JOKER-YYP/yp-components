import type { ApiRow } from "../button/api";

export const appPropRows: ApiRow[] = [
  {
    name: "component",
    type: `string | false`,
    defaultValue: `'div'`,
    description: "渲染根元素；false 不创建 DOM",
    version: "0.1.0",
  },
  {
    name: "rootClass / rootClassName",
    type: "string",
    defaultValue: "—",
    description: "根节点额外 class（历史 rootClass rootClassName）",
    version: "0.1.0",
  },
  {
    name: "message",
    type: "AppMessageConfig",
    defaultValue: "—",
    description:
      "Message 全局配置：duration / maxCount(max) / placement / offset…",
    version: "0.1.0",
  },
  {
    name: "notification",
    type: "AppNotificationConfig",
    defaultValue: "—",
    description: "Notification 全局配置：duration / placement / maxCount…",
    version: "0.1.0",
  },
  {
    name: "modal",
    type: "AppModalConfig",
    defaultValue: "—",
    description: "Modal.confirm 默认项：width / okText / cancelText…",
    version: "0.1.0",
  },
];

export const appHookRows: ApiRow[] = [
  {
    name: "useApp",
    type: "{ message, notification, modal }",
    defaultValue: "—",
    description: "获取上下文 API；未包裹时回退静态方法",
    version: "0.1.0",
  },
  {
    name: "message",
    type: "typeof Message",
    defaultValue: "—",
    description: "success / error / info / warning / loading / config…",
    version: "0.1.0",
  },
  {
    name: "notification",
    type: "typeof Notification",
    defaultValue: "—",
    description: "success / error / info / warning / open / config…",
    version: "0.1.0",
  },
  {
    name: "modal.confirm",
    type: "(options) => void",
    defaultValue: "—",
    description: "确认对话框（合并 App.modal 默认配置）",
    version: "0.1.0",
  },
];
