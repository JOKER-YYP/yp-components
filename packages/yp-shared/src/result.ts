import { cx, normalizeSize, type ComponentSize } from './common'
import { MESSAGE_ICON_PATHS } from './message'

/**
 * Result 配置并集：
 * Element Plus Result / Ant Design Result / TDesign Result / Naive UI Result
 */
export type ResultStatus =
  | 'success'
  | 'error'
  | 'info'
  | 'warning'
  | 'primary'
  | '404'
  | '403'
  | '500'
  | '418'

/** 输入别名：TD default→info；danger→error；EP icon 亦可作状态 */
export type ResultStatusInput = ResultStatus | 'default' | 'danger' | 'exception'

export type ResultSizeInput =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'huge'
  | 'default'

export interface ResultBaseProps {
  /**
   * 结果状态：
   * Ant·Naive status；EP icon（预设）；TD theme
   */
  status?: ResultStatusInput
  theme?: ResultStatusInput
  /**
   * EP icon：预设状态字符串，或自定义节点；
   * Ant icon：自定义节点；
   * TD icon：false 隐藏 / string / 节点
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: ResultStatusInput | false | string | any
  /** TD image：图片 URL 或节点；优先于预设图标 */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: string | false | any
  /** 标题 */
  title?: string
  /**
   * 副标题 / 描述：
   * Ant subTitle；EP sub-title；Naive·TD description
   */
  subTitle?: string
  subtitle?: string
  description?: string
  /** Naive size */
  size?: ResultSizeInput
  /** 是否显示图标；TD icon=false；Naive 无此 prop 时默认 true */
  showIcon?: boolean
  className?: string
  customClass?: string
}

export const RESULT_STATUS_TITLE: Record<ResultStatus, string> = {
  success: '成功提示',
  error: '错误提示',
  info: '信息提示',
  warning: '警告提示',
  primary: '主要提示',
  '404': '404',
  '403': '403',
  '500': '500',
  '418': '418',
}

export const RESULT_STATUS_SUBTITLE: Partial<Record<ResultStatus, string>> = {
  '404': '抱歉，您访问的页面不存在',
  '403': '抱歉，您无权访问该页面',
  '500': '抱歉，服务器出错了',
  '418': '抱歉，服务器拒绝煮咖啡',
}

const STATUS_SET = new Set<string>([
  'success',
  'error',
  'info',
  'warning',
  'primary',
  '404',
  '403',
  '500',
  '418',
])

export function normalizeResultStatus(raw?: ResultStatusInput | null): ResultStatus {
  if (raw == null || raw === 'default') return 'info'
  if (raw === 'danger' || raw === 'exception') return 'error'
  if (STATUS_SET.has(String(raw))) return raw as ResultStatus
  return 'info'
}

/** 是否为状态预设字符串（可用于 EP icon="success"） */
export function isResultStatusPreset(value: unknown): value is ResultStatusInput {
  if (typeof value !== 'string') return false
  if (value === 'default' || value === 'danger' || value === 'exception') return true
  return STATUS_SET.has(value)
}

export function resolveResultStatus(
  props: Pick<ResultBaseProps, 'status' | 'theme' | 'icon'>,
): ResultStatus {
  if (props.status != null) return normalizeResultStatus(props.status)
  if (props.theme != null) return normalizeResultStatus(props.theme)
  // EP：icon 传预设状态字符串
  if (isResultStatusPreset(props.icon)) return normalizeResultStatus(props.icon)
  return 'info'
}

export function resolveResultSize(size?: ResultSizeInput): ComponentSize {
  if (size === 'huge') return 'lg'
  return normalizeSize(size as ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default')
}

export function resolveResultTitle(
  props: Pick<ResultBaseProps, 'title' | 'status' | 'theme' | 'icon'>,
): string {
  if (props.title != null) return props.title
  const status = resolveResultStatus(props)
  return RESULT_STATUS_TITLE[status] ?? ''
}

export function resolveResultSubTitle(
  props: Pick<ResultBaseProps, 'subTitle' | 'subtitle' | 'description' | 'status' | 'theme' | 'icon'>,
): string {
  if (props.subTitle != null) return props.subTitle
  if (props.subtitle != null) return props.subtitle
  if (props.description != null) return props.description
  const status = resolveResultStatus(props)
  return RESULT_STATUS_SUBTITLE[status] ?? ''
}

export function resolveResultShowIcon(
  props: Pick<ResultBaseProps, 'showIcon' | 'icon' | 'image'>,
): boolean {
  if (props.icon === false) return false
  if (props.image === false) return false
  if (props.showIcon != null) return Boolean(props.showIcon)
  return true
}

export type ResultIconMode = 'none' | 'preset' | 'url' | 'custom'

export function resolveResultIcon(props: ResultBaseProps): {
  mode: ResultIconMode
  status: ResultStatus
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value?: any
  url?: string
} {
  const status = resolveResultStatus(props)
  if (!resolveResultShowIcon(props)) return { mode: 'none', status }

  // TD image 优先
  if (props.image != null && props.image !== false) {
    if (typeof props.image === 'string') {
      return { mode: 'url', status, url: props.image }
    }
    return { mode: 'custom', status, value: props.image }
  }

  if (props.icon != null && props.icon !== false) {
    if (isResultStatusPreset(props.icon)) {
      return { mode: 'preset', status: normalizeResultStatus(props.icon) }
    }
    if (typeof props.icon === 'string' && looksLikeUrl(props.icon)) {
      return { mode: 'url', status, url: props.icon }
    }
    // 普通字符串当自定义文案图标；对象/组件当 custom
    if (typeof props.icon === 'string') {
      return { mode: 'custom', status, value: props.icon }
    }
    return { mode: 'custom', status, value: props.icon }
  }

  return { mode: 'preset', status }
}

function looksLikeUrl(s: string): boolean {
  return /^(https?:|data:|blob:|\/|\.\/)/i.test(s) || /\.(png|jpe?g|gif|svg|webp)(\?|$)/i.test(s)
}

export function resolveResultClassName(
  props: Pick<ResultBaseProps, 'className' | 'customClass'>,
): string {
  return props.className ?? props.customClass ?? ''
}

export function resultClassName(
  props: { status?: ResultStatus; size?: ComponentSize } = {},
  extra?: string,
): string {
  return cx(
    'yp-result',
    props.status && `yp-result--${props.status}`,
    props.size && props.size !== 'md' && `yp-result--${props.size}`,
    extra,
  )
}

/** 状态色（用于图标）；info 用中性灰，与 EP info 区分于 primary */
export function resultStatusColor(status: ResultStatus): string {
  if (status === 'success') return 'var(--yp-color-success, #2ba471)'
  if (status === 'error') return 'var(--yp-color-danger, #d54941)'
  if (status === 'warning') return 'var(--yp-color-warning, #e37318)'
  if (status === 'primary') return 'var(--yp-color-primary)'
  if (status === 'info') return 'var(--yp-color-text-secondary, #909399)'
  if (status === '404' || status === '403' || status === '500' || status === '418') {
    return 'var(--yp-color-primary)'
  }
  return 'var(--yp-color-primary)'
}

/** @deprecated 保留导出；预设图标已改为专用 Result SVG */
export function resultStatusIconPath(status: ResultStatus): string {
  if (status === 'success') return MESSAGE_ICON_PATHS.success
  if (status === 'error') return MESSAGE_ICON_PATHS.danger
  if (status === 'warning') return MESSAGE_ICON_PATHS.warning
  if (status === 'primary') return MESSAGE_ICON_PATHS.primary
  return MESSAGE_ICON_PATHS.info
}

/**
 * Element Plus Result 同款图标（@element-plus/icons-vue）：
 * CircleCheckFilled / WarningFilled / CircleCloseFilled / InfoFilled
 * 使用 currentColor，由 CSS 按状态上色
 */
const RESULT_EP_ICON_PATH: Record<
  Exclude<ResultStatus, '404' | '403' | '500' | '418'>,
  string
> = {
  success:
    'M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m-55.808 536.384-99.52-99.584a38.4 38.4 0 1 0-54.336 54.336l126.72 126.72a38.272 38.272 0 0 0 54.336 0l262.4-262.464a38.4 38.4 0 1 0-54.272-54.336z',
  error:
    'M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 393.664L407.936 353.6a38.4 38.4 0 1 0-54.336 54.336L457.664 512 353.6 616.064a38.4 38.4 0 1 0 54.336 54.336L512 566.336 616.064 670.4a38.4 38.4 0 1 0 54.336-54.336L566.336 512 670.4 407.936a38.4 38.4 0 1 0-54.336-54.336z',
  warning:
    'M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 192a58.432 58.432 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.432 58.432 0 0 0 512 256m0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4',
  info: 'M512 64a448 448 0 1 1 0 896.064A448 448 0 0 1 512 64m67.2 275.072c33.28 0 60.288-23.104 60.288-57.344s-27.072-57.344-60.288-57.344c-33.28 0-60.16 23.104-60.16 57.344s26.88 57.344 60.16 57.344M590.912 699.2c0-6.848 2.368-24.64 1.024-34.752l-52.608 60.544c-10.88 11.456-24.512 19.392-30.912 17.28a12.992 12.992 0 0 1-8.256-14.72l87.68-276.992c7.168-35.136-12.544-67.2-54.336-71.296-44.096 0-108.992 44.736-148.48 101.504 0 6.784-1.28 23.68.064 33.792l52.544-60.608c10.88-11.328 23.552-19.328 29.952-17.152a12.8 12.8 0 0 1 7.808 16.128L388.48 728.576c-10.048 32.256 8.96 63.872 55.04 71.04 67.84 0 107.904-43.648 147.456-100.416z',
  primary:
    'M512 64a448 448 0 1 1 0 896.064A448 448 0 0 1 512 64m67.2 275.072c33.28 0 60.288-23.104 60.288-57.344s-27.072-57.344-60.288-57.344c-33.28 0-60.16 23.104-60.16 57.344s26.88 57.344 60.16 57.344M590.912 699.2c0-6.848 2.368-24.64 1.024-34.752l-52.608 60.544c-10.88 11.456-24.512 19.392-30.912 17.28a12.992 12.992 0 0 1-8.256-14.72l87.68-276.992c7.168-35.136-12.544-67.2-54.336-71.296-44.096 0-108.992 44.736-148.48 101.504 0 6.784-1.28 23.68.064 33.792l52.544-60.608c10.88-11.328 23.552-19.328 29.952-17.152a12.8 12.8 0 0 1 7.808 16.128L388.48 728.576c-10.048 32.256 8.96 63.872 55.04 71.04 67.84 0 107.904-43.648 147.456-100.416z',
}

export function resultStatusSvg(status: Exclude<ResultStatus, '404' | '403' | '500' | '418'>): string {
  const d = RESULT_EP_ICON_PATH[status] ?? RESULT_EP_ICON_PATH.info
  return `<svg class="yp-result__svg yp-result__svg--status" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" focusable="false" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`
}

/**
 * HTTP 插画：统一构图（地面椭圆 + 主体），图内不再重复状态码（标题已展示）
 */
export function resultHttpSvg(status: '404' | '403' | '500' | '418'): string {
  const p = 'var(--yp-color-primary)'
  const a = 'color-mix(in srgb, var(--yp-color-primary) 10%, #fff)'
  const b = 'color-mix(in srgb, var(--yp-color-primary) 22%, #fff)'
  const c = 'color-mix(in srgb, var(--yp-color-primary) 38%, #fff)'
  const ground = 'var(--yp-color-fill-secondary, #eef1f5)'

  if (status === '403') {
    // 锁具：锁梁 + 锁身 + 钥匙孔
    return `<svg class="yp-result__svg yp-result__svg--http" viewBox="0 0 240 180" aria-hidden="true"><ellipse cx="120" cy="158" rx="78" ry="10" fill="${ground}"/><rect x="78" y="86" width="84" height="62" rx="12" fill="${b}"/><rect x="88" y="96" width="64" height="42" rx="8" fill="${p}"/><circle cx="120" cy="114" r="7" fill="#fff"/><path d="M120 121v12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M92 86V70c0-15.5 12.5-28 28-28s28 12.5 28 28v16" fill="none" stroke="${p}" stroke-width="10" stroke-linecap="round"/><circle cx="54" cy="120" r="18" fill="${a}"/><circle cx="190" cy="100" r="14" fill="${a}"/></svg>`
  }
  if (status === '500') {
    // 服务器故障：机柜 + 警示
    return `<svg class="yp-result__svg yp-result__svg--http" viewBox="0 0 240 180" aria-hidden="true"><ellipse cx="120" cy="158" rx="78" ry="10" fill="${ground}"/><rect x="70" y="48" width="100" height="100" rx="14" fill="${a}"/><rect x="82" y="62" width="76" height="22" rx="6" fill="${b}"/><rect x="82" y="92" width="76" height="22" rx="6" fill="${b}"/><rect x="82" y="122" width="76" height="14" rx="6" fill="${c}"/><circle cx="96" cy="73" r="4" fill="${p}"/><circle cx="96" cy="103" r="4" fill="${p}"/><circle cx="168" cy="56" r="26" fill="${p}"/><path d="M158 46l20 20M178 46l-20 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`
  }
  if (status === '418') {
    // 茶壶
    return `<svg class="yp-result__svg yp-result__svg--http" viewBox="0 0 240 180" aria-hidden="true"><ellipse cx="120" cy="158" rx="78" ry="10" fill="${ground}"/><path d="M78 108h70v14c0 16-13 28-28 28H106c-15 0-28-12-28-28v-14z" fill="${b}"/><path d="M86 70h54c8 0 14 6 14 14v24H72V84c0-8 6-14 14-14z" fill="${p}"/><path d="M154 86h20a16 16 0 0 1 0 32h-20" fill="none" stroke="${p}" stroke-width="8" stroke-linecap="round"/><path d="M98 58c2-14 14-24 28-24 10 0 18 4 22 12" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="96" r="12" fill="${a}"/><circle cx="196" cy="120" r="16" fill="${a}"/></svg>`
  }
  // 404：空页面 + 放大镜
  return `<svg class="yp-result__svg yp-result__svg--http" viewBox="0 0 240 180" aria-hidden="true"><ellipse cx="120" cy="158" rx="78" ry="10" fill="${ground}"/><rect x="58" y="42" width="92" height="108" rx="12" fill="${a}"/><rect x="70" y="56" width="68" height="10" rx="5" fill="${c}"/><rect x="70" y="76" width="52" height="8" rx="4" fill="${b}"/><rect x="70" y="94" width="60" height="8" rx="4" fill="${b}"/><rect x="70" y="112" width="40" height="8" rx="4" fill="${b}"/><circle cx="168" cy="112" r="30" fill="${b}"/><circle cx="168" cy="112" r="16" fill="none" stroke="${p}" stroke-width="8"/><path d="M180 124l18 18" fill="none" stroke="${p}" stroke-width="8" stroke-linecap="round"/></svg>`
}

export function resultPresetSvg(status: ResultStatus): string {
  if (status === '404' || status === '403' || status === '500' || status === '418') {
    return resultHttpSvg(status)
  }
  return resultStatusSvg(status)
}
