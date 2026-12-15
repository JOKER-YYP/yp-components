import type { ApiRow } from "../button/api";

export const configProviderPropRows: ApiRow[] = [
  {
    name: "size / componentSize",
    type: `'sm' | 'md' | 'lg' | 'small' | 'middle' | 'medium' | 'large' | 'default'`,
    defaultValue: `'md'`,
    description: "全局组件尺寸",
    version: "0.1.0",
  },
  {
    name: "theme",
    type: `'light' | 'dark' | ConfigThemeConfig`,
    defaultValue: `'light'`,
    description: "主题模式或对象：mode / token / cssVar / inherit",
    version: "0.1.0",
  },
  {
    name: "themeOverrides",
    type: "ConfigThemeToken",
    defaultValue: "—",
    description: "Design Token 覆盖，并入 theme.token",
    version: "0.1.0",
  },
  {
    name: "locale",
    type: `string | YpLocale`,
    defaultValue: `'zh-CN'`,
    description: "语言包",
    version: "0.1.0",
  },
  {
    name: "direction",
    type: `'ltr' | 'rtl'`,
    defaultValue: `'ltr'`,
    description: "布局方向",
    version: "0.1.0",
  },
  {
    name: "zIndex",
    type: "number",
    defaultValue: "—",
    description: "浮层初始 z-index",
    version: "0.1.0",
  },
  {
    name: "prefixCls / namespace / classPrefix",
    type: "string",
    defaultValue: `'yp'`,
    description: "类名前缀",
    version: "0.1.0",
  },
  {
    name: "getPopupContainer",
    type: "(triggerNode?) => HTMLElement",
    defaultValue: "—",
    description: "浮层挂载容器",
    version: "0.1.0",
  },
  {
    name: "getTargetContainer",
    type: "() => HTMLElement | Window",
    defaultValue: "—",
    description: "Affix / Anchor 滚动容器",
    version: "0.1.0",
  },
  {
    name: "componentDisabled / disabled",
    type: "boolean",
    defaultValue: "false",
    description: "子树内组件默认禁用",
    version: "0.1.0",
  },
  {
    name: "variant",
    type: `'outlined' | 'filled' | 'borderless' | 'base'`,
    defaultValue: "—",
    description: "数据录入默认形态",
    version: "0.1.0",
  },
  {
    name: "message",
    type: "AppMessageConfig",
    defaultValue: "—",
    description: "Message 全局配置",
    version: "0.1.0",
  },
  {
    name: "notification",
    type: "AppNotificationConfig",
    defaultValue: "—",
    description: "Notification 全局配置",
    version: "0.1.0",
  },
  {
    name: "button",
    type: "ConfigButtonConfig",
    defaultValue: "—",
    description: "按钮相关：autoInsertSpace",
    version: "0.1.0",
  },
  {
    name: "renderEmpty",
    type: "(componentName?) => unknown",
    defaultValue: "—",
    description: "空状态自定义渲染",
    version: "0.1.0",
  },
  {
    name: "globalConfig",
    type: "object",
    defaultValue: "—",
    description: "风格统一配置入口，字段会展平合并进当前层",
    version: "0.1.0",
  },
];

export const configProviderSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "子应用或子树",
    version: "0.1.0",
  },
];

export const configProviderHookRows: ApiRow[] = [
  {
    name: "useConfig",
    type: "ConfigProviderValue | ComputedRef<…>",
    defaultValue: "—",
    description: "读取最近一层合并后的全局配置（Vue3 返回 ComputedRef）",
    version: "0.1.0",
  },
  {
    name: "useConfig({ detailed: true })",
    type: "UseConfigResult",
    defaultValue: "—",
    description:
      "结构化结果：size / theme / direction / disabled / prefixCls / locale / token…",
    version: "0.1.0",
  },
];
