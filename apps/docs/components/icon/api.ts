import type { ApiRow } from "../button/api";

export const iconPropRows: ApiRow[] = [
  {
    name: "size",
    type: "number | string | 'sm' | 'md' | 'lg' | 'small' | 'medium' | 'large'",
    defaultValue: "继承父级字号",
    description:
      "图标尺寸。数字默认单位 px；也支持 sm/md/lg（及 small/medium/large）、1em、20px 等（Element size size size）",
    version: "0.1.0",
  },
  {
    name: "color",
    type: "string",
    defaultValue: "继承 currentColor",
    description: "图标颜色（Element color color）",
    version: "0.1.0",
  },
  {
    name: "spin",
    type: "boolean",
    defaultValue: "false",
    description: "是否旋转动画（Element is-loading spin）",
    version: "0.1.0",
  },
  {
    name: "rotate",
    type: "number",
    defaultValue: "undefined",
    description: "静态旋转角度，单位度。与 spin 同时存在时以 spin 为准",
    version: "0.1.0",
  },
  {
    name: "depth",
    type: "1 | 2 | 3 | 4 | 5",
    defaultValue: "undefined",
    description: "色阶深度，1 最深、5 最浅",
    version: "0.1.0",
  },
  {
    name: "component",
    type: "Component",
    defaultValue: "undefined",
    description: "以组件形式传入图标；与默认插槽二选一",
    version: "0.1.0",
  },
];

export const iconEventRows: ApiRow[] = [
  {
    name: "click",
    type: "(event: MouseEvent) => void",
    defaultValue: "—",
    description: "点击图标时触发",
    version: "0.1.0",
  },
];

export const iconSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description:
      "自定义图标内容，通常为 SVG 或第三方图标组件（如 xicons / iconify）",
    version: "0.1.0",
  },
];
