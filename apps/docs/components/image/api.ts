import type { ApiRow } from "../button/api";

export const imagePropRows: ApiRow[] = [
  {
    name: "src",
    type: "string",
    defaultValue: "—",
    description: "图片地址",
    version: "0.1.0",
  },
  {
    name: "alt",
    type: "string",
    defaultValue: "—",
    description: "替代文本",
    version: "0.1.0",
  },
  {
    name: "fit / objectFit",
    type: "fill | contain | cover | none | scale-down",
    defaultValue: "fill",
    description: "object-fit；默认 fill",
    version: "0.1.0",
  },
  {
    name: "shape",
    type: "'square' | 'round' | 'circle'",
    defaultValue: "square",
    description: "形状",
    version: "0.2.0",
  },
  {
    name: "gallery",
    type: "boolean",
    defaultValue: "false",
    description: "图集角标",
    version: "0.2.0",
  },
  {
    name: "preview / previewDisabled",
    type: "boolean | ImagePreviewConfig",
    defaultValue: "false",
    description: "开启预览；可传配置对象",
    version: "0.1.0",
  },
  {
    name: "previewSrc / previewSrcList / initialIndex",
    type: "string / string[] / number",
    defaultValue: "—",
    description: "预览大图或图集列表",
    version: "0.2.0",
  },
  {
    name: "width / height",
    type: "number | string",
    defaultValue: "—",
    description: "宽高；数字自动补 px",
    version: "0.1.0",
  },
  {
    name: "lazy / imgLoading",
    type: "boolean / lazy | eager",
    defaultValue: "false",
    description: "懒加载；对应原生 loading",
    version: "0.2.0",
  },
  {
    name: "fallback / fallbackSrc",
    type: "string",
    defaultValue: "—",
    description: "加载失败兜底图",
    version: "0.2.0",
  },
  {
    name: "placeholder",
    type: "string | slot",
    defaultValue: "—",
    description: "加载中占位；#loading / #placeholder",
    version: "0.2.0",
  },
  {
    name: "overlayContent / overlayTrigger",
    type: "string | slot / always | hover",
    defaultValue: "— / always",
    description: "浮层内容与触发",
    version: "0.2.0",
  },
  {
    name: "position",
    type: "string",
    defaultValue: "—",
    description: "object-position",
    version: "0.2.0",
  },
  {
    name: "closeOnEsc / closeOnOverlay",
    type: "boolean",
    defaultValue: "true",
    description: "预览 ESC / 点遮罩关闭",
    version: "0.2.0",
  },
  {
    name: "zIndex",
    type: "number",
    defaultValue: "3000",
    description: "预览层 z-index",
    version: "0.2.0",
  },
];

export const imageEventRows: ApiRow[] = [
  {
    name: "load",
    type: "(e) => void",
    defaultValue: "—",
    description: "加载成功",
    version: "0.2.0",
  },
  {
    name: "error",
    type: "(e) => void",
    defaultValue: "—",
    description: "加载失败",
    version: "0.2.0",
  },
  {
    name: "preview-open / preview-close",
    type: "() => void",
    defaultValue: "—",
    description: "预览开关",
    version: "0.2.0",
  },
];

export const imageSlotRows: ApiRow[] = [
  {
    name: "loading / placeholder",
    type: "slot",
    defaultValue: "—",
    description: "加载中",
    version: "0.2.0",
  },
  {
    name: "error",
    type: "slot",
    defaultValue: "—",
    description: "失败态",
    version: "0.2.0",
  },
  {
    name: "overlay / overlayContent",
    type: "slot",
    defaultValue: "—",
    description: "浮层",
    version: "0.2.0",
  },
];
