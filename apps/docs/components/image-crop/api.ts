import type { ApiRow } from "../button/api";

export const imageCropPropRows: ApiRow[] = [
  {
    name: "src",
    type: "string",
    defaultValue: "—",
    description: "图片地址",
    version: "0.1.0",
  },
  {
    name: "aspect",
    type: "number | false | null",
    defaultValue: "1",
    description: "宽高比；false/null 为自由比例（可随意调整裁剪形状）",
    version: "0.1.0",
  },
  {
    name: "movable",
    type: "boolean",
    defaultValue: "true",
    description: "是否可拖动裁切框",
    version: "0.1.0",
  },
  {
    name: "resizable",
    type: "boolean",
    defaultValue: "true",
    description: "是否可拖拽手柄调整裁切框",
    version: "0.1.0",
  },
  {
    name: "zoomable",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示缩放滑杆",
    version: "0.1.0",
  },
  {
    name: "modal",
    type: "boolean",
    defaultValue: "false",
    description: "是否弹层模式",
    version: "0.1.0",
  },
  {
    name: "open / visible",
    type: "boolean",
    defaultValue: "—",
    description: "弹层可见（modal）",
    version: "0.1.0",
  },
  {
    name: "modalTitle",
    type: "string",
    defaultValue: `'编辑图片'`,
    description: "弹层标题",
    version: "0.1.0",
  },
  {
    name: "viewSize",
    type: "number",
    defaultValue: "320",
    description: "预览区边长",
    version: "0.1.0",
  },
  {
    name: "cropBoxRatio",
    type: "number",
    defaultValue: "0.8",
    description: "初始裁切框相对预览区比例",
    version: "0.1.0",
  },
  {
    name: "minCropSize",
    type: "number",
    defaultValue: "40",
    description: "裁切框最小边长",
    version: "0.1.0",
  },
  {
    name: "quality",
    type: "number",
    defaultValue: "0.9",
    description: "输出质量 0–1",
    version: "0.1.0",
  },
  {
    name: "outputType",
    type: "string",
    defaultValue: `'image/jpeg'`,
    description: "输出 MIME",
    version: "0.1.0",
  },
  {
    name: "minZoom / maxZoom",
    type: "number",
    defaultValue: "1 / 3",
    description: "缩放范围",
    version: "0.1.0",
  },
  {
    name: "showActions",
    type: "boolean",
    defaultValue: "true",
    description: "内联模式是否显示确定/取消",
    version: "0.1.0",
  },
];

export const imageCropEventRows: ApiRow[] = [
  {
    name: "confirm",
    type: "({ blob, file }) => void",
    defaultValue: "—",
    description: "确定裁切",
    version: "0.1.0",
  },
  {
    name: "cancel",
    type: "() => void",
    defaultValue: "—",
    description: "取消",
    version: "0.1.0",
  },
  {
    name: "change",
    type: "(crop) => void",
    defaultValue: "—",
    description: "裁切框变化",
    version: "0.1.0",
  },
  {
    name: "update:open / update:visible",
    type: "(open) => void",
    defaultValue: "—",
    description: "弹层显隐",
    version: "0.1.0",
  },
];

export const imageCropMethodRows: ApiRow[] = [
  {
    name: "getCropBlob",
    type: "() => Promise<Blob | null>",
    defaultValue: "—",
    description: "获取裁切 Blob",
    version: "0.1.0",
  },
  {
    name: "getCropFile",
    type: "(name?) => Promise<File | null>",
    defaultValue: "—",
    description: "获取裁切 File",
    version: "0.1.0",
  },
  {
    name: "reset",
    type: "() => void",
    defaultValue: "—",
    description: "重置缩放与裁切框",
    version: "0.1.0",
  },
];
