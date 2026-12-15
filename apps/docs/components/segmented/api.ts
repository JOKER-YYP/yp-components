import type { ApiRow } from "../button/api";

export const segmentedPropRows: ApiRow[] = [
  {
    name: "options",
    type: `(string | number | boolean | SegmentedOption)[]`,
    defaultValue: "[]",
    description:
      "选项；对象可含 label / value / disabled / icon / tooltip / className",
    version: "0.1.0",
  },
  {
    name: "v-model / value / modelValue",
    type: "string | number | boolean",
    defaultValue: "—",
    description: "当前选中值；亦支持 update:value",
    version: "0.1.0",
  },
  {
    name: "defaultValue",
    type: "string | number | boolean",
    defaultValue: "—",
    description: "非受控默认值",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'sm' | 'md' | 'lg'`,
    defaultValue: "'md'",
    description: "尺寸；兼容 small/medium/large",
    version: "0.1.0",
  },
  {
    name: "block",
    type: "boolean",
    defaultValue: "false",
    description: "撑满父宽",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "整体禁用",
    version: "0.1.0",
  },
  {
    name: "shape",
    type: `'default' | 'round'`,
    defaultValue: "'default'",
    description: "形状；round 胶囊形",
    version: "0.1.0",
  },
  {
    name: "direction / vertical / orientation",
    type: `'horizontal' | 'vertical' | boolean`,
    defaultValue: "'horizontal'",
    description: "排列方向",
    version: "0.1.0",
  },
  {
    name: "variant",
    type: `'default' | 'primary-filled' | 'outline'`,
    defaultValue: "'default'",
    description: "视觉变体；primary-filled / outline Radio.button",
    version: "0.1.0",
  },
  {
    name: "name",
    type: "string",
    defaultValue: "自动生成",
    description: "原生 radio name",
    version: "0.1.0",
  },
  {
    name: "fieldNames / props",
    type: `{ label?, value?, disabled?, icon? }`,
    defaultValue: "—",
    description: "自定义 options 字段名；props 为 别名",
    version: "0.1.0",
  },
];

export const segmentedEventRows: ApiRow[] = [
  {
    name: "change",
    type: "(value) => void",
    defaultValue: "—",
    description: "选中值变化",
    version: "0.1.0",
  },
  {
    name: "update:modelValue / update:value",
    type: "(value) => void",
    defaultValue: "—",
    description: "受控同步",
    version: "0.1.0",
  },
];

export const segmentedSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "{ item, option, index, selected }",
    defaultValue: "—",
    description: "自定义选项内容",
    version: "0.1.0",
  },
];
