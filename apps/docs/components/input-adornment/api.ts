import type { ApiRow } from "../button/api";

export const inputAdornmentPropRows: ApiRow[] = [
  {
    name: "prepend / append",
    type: "string | slot | ReactNode",
    defaultValue: "—",
    description: "前后装饰",
    version: "0.1.0",
  },
  {
    name: "addonBefore / addonAfter",
    type: "string | slot | ReactNode",
    defaultValue: "—",
    description: "历史别名，分别映射 prepend / append",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'sm' | 'md' | 'lg' | …`,
    defaultValue: `'md'`,
    description: "装饰区尺寸（与内部 Input 对齐）",
    version: "0.1.0",
  },
  {
    name: "status",
    type: `'default' | 'error' | 'warning' | 'success' | 'danger'`,
    defaultValue: `'default'`,
    description: "装饰区校验态描边/文字色",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "禁用整组装饰（不拦截子组件自身 disabled）",
    version: "0.1.0",
  },
  {
    name: "borderless / block",
    type: "boolean",
    defaultValue: "false",
    description: "无边框装饰 / 占满宽度",
    version: "0.1.0",
  },
];

export const inputAdornmentSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "—",
    defaultValue: "—",
    description: "被装饰的表单控件（Input / Select / TagInput 等）",
    version: "0.1.0",
  },
  {
    name: "prepend / append",
    type: "—",
    defaultValue: "—",
    description: "前后装饰（优先于同名 props",
    version: "0.1.0",
  },
  {
    name: "addonBefore / addonAfter",
    type: "—",
    defaultValue: "—",
    description: "别名插槽",
    version: "0.1.0",
  },
];
