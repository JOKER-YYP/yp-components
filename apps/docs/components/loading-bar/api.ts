import type { ApiRow } from "../button/api";

export const loadingBarPropRows: ApiRow[] = [
  {
    name: "status",
    type: "idle | loading | success | error | finishing",
    defaultValue: "—",
    description: "声明式状态",
    version: "0.1.0",
  },
  {
    name: "percent / progress",
    type: "number",
    defaultValue: "—",
    description: "进度；percent 为 0–100，progress 为 0–1（NProgress）",
    version: "0.1.0",
  },
  {
    name: "color / successColor / errorColor",
    type: "string",
    defaultValue: "主题色",
    description: "条颜色；对应 loadingBarStyle",
    version: "0.1.0",
  },
  {
    name: "height",
    type: "number | string",
    defaultValue: "2",
    description: "条高度",
    version: "0.1.0",
  },
  {
    name: "showSpinner",
    type: "boolean",
    defaultValue: "false",
    description: "右上角 spinner；NProgress showSpinner",
    version: "0.1.0",
  },
  {
    name: "to / parent",
    type: "string | HTMLElement | false",
    defaultValue: "body",
    description: "挂载目标；NProgress parent",
    version: "0.1.0",
  },
  {
    name: "containerClass / containerStyle",
    type: "string | object",
    defaultValue: "—",
    description: "容器类名与样式",
    version: "0.1.0",
  },
  {
    name: "loadingBarStyle",
    type: "{ loading?, error?, success? }",
    defaultValue: "—",
    description: "各状态下的条样式",
    version: "0.1.0",
  },
  {
    name: "zIndex",
    type: "number",
    defaultValue: "2000",
    description: "层级",
    version: "0.1.0",
  },
];

export const loadingBarProviderPropRows: ApiRow[] = [
  {
    name: "to / parent / containerClass / containerStyle / loadingBarStyle",
    type: "—",
    defaultValue: "—",
    description: "同 LoadingBarProvider；会 sync 到全局 loadingBar.configure",
    version: "0.1.0",
  },
  {
    name: "trickle / trickleSpeed / speed / showSpinner / color / height",
    type: "—",
    defaultValue: "见 defaults",
    description: "NProgress 风格配置透传",
    version: "0.1.0",
  },
];

export const loadingBarMethodRows: ApiRow[] = [
  {
    name: "start(from?)",
    type: "(from?: number) => void",
    defaultValue: "—",
    description: "开始；from 为初始进度",
    version: "0.1.0",
  },
  {
    name: "finish / done(force?)",
    type: "() => void",
    defaultValue: "—",
    description: "完成；NProgress done",
    version: "0.1.0",
  },
  {
    name: "error",
    type: "() => void",
    defaultValue: "—",
    description: "错误态",
    version: "0.1.0",
  },
  {
    name: "set(n) / inc(amount?)",
    type: "(n: number) => void",
    defaultValue: "—",
    description: "设置/递增进度；NProgress；n 支持 0–1 或 0–100",
    version: "0.1.0",
  },
  {
    name: "configure(options)",
    type: "(Partial<Config>) => api",
    defaultValue: "—",
    description:
      "NProgress configure：minimum/speed/trickle/showSpinner/parent/color…",
    version: "0.1.0",
  },
  {
    name: "isStarted / getStatus / getPercent / remove",
    type: "—",
    defaultValue: "—",
    description: "查询与销毁",
    version: "0.1.0",
  },
];
