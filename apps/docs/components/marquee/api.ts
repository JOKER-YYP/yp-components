import type { ApiRow } from "../button/api";

export const marqueePropRows: ApiRow[] = [
  {
    name: "speed",
    type: "number",
    defaultValue: "48",
    description: "滚动速度，单位 px/s",
    version: "0.1.0",
  },
  {
    name: "autoFill",
    type: "boolean",
    defaultValue: "false",
    description: "是否用内容重复铺满容器空白",
    version: "0.1.0",
  },
  {
    name: "play",
    type: "boolean",
    defaultValue: "true",
    description: "是否播放；支持 v-model:play（react-fast-marquee）",
    version: "0.1.0",
  },
  {
    name: "pauseOnHover",
    type: "boolean",
    defaultValue: "true",
    description: "悬停暂停（RFM Marquee PR）",
    version: "0.1.0",
  },
  {
    name: "pauseOnClick",
    type: "boolean",
    defaultValue: "false",
    description: "按住暂停（react-fast-marquee）",
    version: "0.1.0",
  },
  {
    name: "direction",
    type: `'left' | 'right' | 'up' | 'down' | 'horizontal' | 'vertical'`,
    defaultValue: `'left'`,
    description: "方向；horizontal→left、vertical→up",
    version: "0.1.0",
  },
  {
    name: "delay",
    type: "number",
    defaultValue: "0",
    description: "启动延迟，单位秒（RFM marquee.delay）",
    version: "0.1.0",
  },
  {
    name: "loop",
    type: "number",
    defaultValue: "0",
    description: "循环次数；0 或 -1 为无限（RFM 0 -1）",
    version: "0.1.0",
  },
  {
    name: "gradient",
    type: "boolean",
    defaultValue: "false",
    description: "两端渐变遮罩（react-fast-marquee）",
    version: "0.1.0",
  },
  {
    name: "gradientColor / gradientWidth",
    type: "string / number | string",
    defaultValue: "主题背景 / 120px",
    description: "渐变颜色与宽度",
    version: "0.1.0",
  },
];

export const marqueeEventRows: ApiRow[] = [
  {
    name: "update:play",
    type: "(play: boolean) => void",
    defaultValue: "—",
    description: "播放状态变化",
    version: "0.1.0",
  },
  {
    name: "cycleComplete",
    type: "() => void",
    defaultValue: "—",
    description: "完成一轮循环（react-fast-marquee onCycleComplete）",
    version: "0.1.0",
  },
  {
    name: "finish",
    type: "() => void",
    defaultValue: "—",
    description: "有限 loop 播完时触发（onFinish）",
    version: "0.1.0",
  },
];

export const marqueeSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "—",
    defaultValue: "—",
    description: "跑马灯内容",
    version: "0.1.0",
  },
];

export const marqueeExposeRows: ApiRow[] = [
  {
    name: "play / pause / resume",
    type: "() => void",
    defaultValue: "—",
    description: "播放 / 暂停 / 继续",
    version: "0.1.0",
  },
  {
    name: "measure",
    type: "() => void",
    defaultValue: "—",
    description: "重新测量内容与容器尺寸",
    version: "0.1.0",
  },
];
