import type { ApiRow } from "../button/api";

export const watermarkPropRows: ApiRow[] = [
  {
    name: "content",
    type: "string | WatermarkText | Array",
    defaultValue: "'YP'",
    description: "文字内容；支持多行数组",
    version: "0.1.0",
  },
  {
    name: "watermarkContent",
    type: "object | object[]",
    defaultValue: "—",
    description: "内容配置（text / url / fontColor…）",
    version: "0.1.0",
  },
  {
    name: "image",
    type: "string",
    defaultValue: "—",
    description: "图片水印（优先）；失败时回退 content",
    version: "0.1.0",
  },
  {
    name: "width / height",
    type: "number",
    defaultValue: "自适应 / 120×64",
    description: "水印单元宽高",
    version: "0.1.0",
  },
  {
    name: "gap / x,y / xGap,yGap",
    type: "[number, number]",
    defaultValue: "[100, 100]",
    description: "水印间距；x/y 为 别名，xGap/yGap 为 别名",
    version: "0.1.0",
  },
  {
    name: "offset / xOffset,yOffset",
    type: "[number, number]",
    defaultValue: "gap/2",
    description: "相对左上角偏移",
    version: "0.1.0",
  },
  {
    name: "rotate",
    type: "number",
    defaultValue: "-22",
    description: "单元旋转角度 °",
    version: "0.1.0",
  },
  {
    name: "globalRotate",
    type: "number",
    defaultValue: "—",
    description: "整层额外旋转",
    version: "0.1.0",
  },
  {
    name: "font",
    type: "WatermarkFont",
    defaultValue: "见说明",
    description:
      "color/fontSize/fontWeight/fontFamily/fontStyle/textAlign/textBaseline/fontGap",
    version: "0.1.0",
  },
  {
    name: "fontSize / fontColor / …",
    type: "—",
    defaultValue: "—",
    description: "扁平字体别名",
    version: "0.1.0",
  },
  {
    name: "lineSpace / lineHeight",
    type: "number",
    defaultValue: "fontSize*0.3",
    description: "多行间距；lineHeight 为 别名",
    version: "0.1.0",
  },
  {
    name: "alpha / imageOpacity",
    type: "number",
    defaultValue: "—",
    description: "整体透明度 / 图片透明度",
    version: "0.1.0",
  },
  {
    name: "zIndex",
    type: "number",
    defaultValue: "9",
    description: "水印层 z-index",
    version: "0.1.0",
  },
  {
    name: "cross",
    type: "boolean",
    defaultValue: "false",
    description: "交错铺满",
    version: "0.1.0",
  },
  {
    name: "isRepeat",
    type: "boolean",
    defaultValue: "true",
    description: "是否平铺重复",
    version: "0.1.0",
  },
  {
    name: "fullscreen",
    type: "boolean",
    defaultValue: "false",
    description: "全屏固定水印",
    version: "0.1.0",
  },
  {
    name: "removable",
    type: "boolean",
    defaultValue: "true",
    description: "false 时 MutationObserver 自动恢复被删水印",
    version: "0.1.0",
  },
  {
    name: "selectable",
    type: "boolean",
    defaultValue: "true",
    description: "下层内容是否可选中",
    version: "0.1.0",
  },
  {
    name: "inherit",
    type: "boolean",
    defaultValue: "true",
    description: "透传标记；样式类 yp-watermark--inherit）",
    version: "0.1.0",
  },
];

export const watermarkEventRows: ApiRow[] = [
  {
    name: "remove",
    type: "() => void",
    defaultValue: "—",
    description: "水印被 DOM 篡改/移除时触发（Vue）；React 为 onRemove",
    version: "0.1.0",
  },
];

export const watermarkSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "—",
    defaultValue: "—",
    description: "被水印覆盖的内容区域",
    version: "0.1.0",
  },
];

export const watermarkExposeRows: ApiRow[] = [
  {
    name: "paint",
    type: "() => Promise<void>",
    defaultValue: "—",
    description: "手动重绘水印",
    version: "0.1.0",
  },
];
