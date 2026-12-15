import {
  cx,
  normalizeSize,
  type ComponentSize,
} from './common'

export type ColorPickerFormat =
  | 'hex'
  | 'hex8'
  | 'rgb'
  | 'rgba'
  | 'hsl'
  | 'hsla'
  | 'hsv'
  | 'hsva'
  | 'hsb'

export type ColorPickerTrigger = 'click' | 'hover'
export type ColorPickerPlacement = 'bottom' | 'top' | 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
export type ColorPickerAction = 'clear' | 'confirm'
export type ColorPickerMode = 'hex' | 'rgb' | 'hsl' | 'hsv' | 'hsb'

export interface HsvaColor {
  h: number // 0-360
  s: number // 0-1
  v: number // 0-1
  a: number // 0-1
}

export interface RgbaColor {
  r: number
  g: number
  b: number
  a: number
}

export interface ColorPresetGroup {
  label?: string
  colors: string[]
}

/**
 * ColorPicker 配置并集：
 * Element Plus ColorPicker / Ant Design ColorPicker /
 * Naive UI ColorPicker / TDesign ColorPicker
 */
export interface ColorPickerBaseProps {
  disabled?: boolean
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default' | 'middle'
  /** EP / TD / Naive；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  /** EP show-alpha；TD enableAlpha；Naive showAlpha；Ant disabledAlpha 取反 */
  showAlpha?: boolean
  enableAlpha?: boolean
  disabledAlpha?: boolean
  /** EP color-format；Ant·TD format */
  colorFormat?: ColorPickerFormat | string
  format?: ColorPickerFormat | string
  /** Naive modes：可用格式列表 */
  modes?: ColorPickerMode[]
  /** EP predefine */
  predefine?: string[]
  /** Naive swatches */
  swatches?: string[]
  /** TD swatchColors；null/[] 不显示 */
  swatchColors?: string[] | null
  /** Ant presets */
  presets?: Array<string | ColorPresetGroup>
  /** Ant showText */
  showText?: boolean | ((color: string) => string)
  /** Naive showPreview；TD showPrimaryColorPreview */
  showPreview?: boolean
  showPrimaryColorPreview?: boolean
  /** Naive actions */
  actions?: ColorPickerAction[] | null
  /** Ant trigger */
  trigger?: ColorPickerTrigger
  /** 弹出受控：Ant open / Naive show；null/不传为非受控 */
  open?: boolean | null
  show?: boolean | null
  defaultOpen?: boolean
  defaultShow?: boolean
  placement?: ColorPickerPlacement
  /** 下拉 class */
  popperClass?: string
  popupClassName?: string
  overlayClassName?: string
  /** TD borderless */
  borderless?: boolean
  /** 清空时返回值，默认 '' */
  valueOnClear?: string | null
  /** Naive·TD recentColors：false 隐藏；数组受控 */
  recentColors?: string[] | false | null
  tabindex?: string | number
  id?: string
  ariaLabel?: string
}

export const DEFAULT_COLOR_SWATCHES = [
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  '#409eff',
  '#67c23a',
  '#e6a23c',
  '#f56c6c',
  '#909399',
]

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

export function hsvToRgb(h: number, s: number, v: number): { r: number; g: number; b: number } {
  const hh = ((h % 360) + 360) % 360
  const c = v * s
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1))
  const m = v - c
  let rp = 0
  let gp = 0
  let bp = 0
  if (hh < 60) [rp, gp, bp] = [c, x, 0]
  else if (hh < 120) [rp, gp, bp] = [x, c, 0]
  else if (hh < 180) [rp, gp, bp] = [0, c, x]
  else if (hh < 240) [rp, gp, bp] = [0, x, c]
  else if (hh < 300) [rp, gp, bp] = [x, 0, c]
  else [rp, gp, bp] = [c, 0, x]
  return {
    r: Math.round((rp + m) * 255),
    g: Math.round((gp + m) * 255),
    b: Math.round((bp + m) * 255),
  }
}

export function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
  const rr = r / 255
  const gg = g / 255
  const bb = b / 255
  const max = Math.max(rr, gg, bb)
  const min = Math.min(rr, gg, bb)
  const d = max - min
  let h = 0
  if (d !== 0) {
    if (max === rr) h = ((gg - bb) / d) % 6
    else if (max === gg) h = (bb - rr) / d + 2
    else h = (rr - gg) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  const s = max === 0 ? 0 : d / max
  return { h, s, v: max }
}

export function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rr = r / 255
  const gg = g / 255
  const bb = b / 255
  const max = Math.max(rr, gg, bb)
  const min = Math.min(rr, gg, bb)
  const l = (max + min) / 2
  let h = 0
  let s = 0
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    if (max === rr) h = ((gg - bb) / d + (gg < bb ? 6 : 0)) * 60
    else if (max === gg) h = ((bb - rr) / d + 2) * 60
    else h = ((rr - gg) / d + 4) * 60
  }
  return { h, s, l }
}

export function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  const hh = ((h % 360) + 360) % 360 / 360
  if (s === 0) {
    const v = Math.round(l * 255)
    return { r: v, g: v, b: v }
  }
  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t
    if (tt < 0) tt += 1
    if (tt > 1) tt -= 1
    if (tt < 1 / 6) return p + (q - p) * 6 * tt
    if (tt < 1 / 2) return q
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6
    return p
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  return {
    r: Math.round(hue2rgb(p, q, hh + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hh) * 255),
    b: Math.round(hue2rgb(p, q, hh - 1 / 3) * 255),
  }
}

function toHex2(n: number) {
  return clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0')
}

export function rgbaToHex(r: number, g: number, b: number, a = 1, withAlpha = false): string {
  const hex = `#${toHex2(r)}${toHex2(g)}${toHex2(b)}`
  if (!withAlpha || a >= 1) return hex.toUpperCase()
  return `${hex}${toHex2(a * 255)}`.toUpperCase()
}

export function hexToRgba(hex: string): RgbaColor | null {
  const raw = hex.trim().replace(/^#/, '')
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$|^[0-9a-fA-F]{8}$/.test(raw)) return null
  let r = 0
  let g = 0
  let b = 0
  let a = 1
  if (raw.length === 3) {
    r = parseInt(raw[0]! + raw[0]!, 16)
    g = parseInt(raw[1]! + raw[1]!, 16)
    b = parseInt(raw[2]! + raw[2]!, 16)
  } else {
    r = parseInt(raw.slice(0, 2), 16)
    g = parseInt(raw.slice(2, 4), 16)
    b = parseInt(raw.slice(4, 6), 16)
    if (raw.length === 8) a = parseInt(raw.slice(6, 8), 16) / 255
  }
  return { r, g, b, a }
}

export function hsvaToRgba(color: HsvaColor): RgbaColor {
  const { r, g, b } = hsvToRgb(color.h, color.s, color.v)
  return { r, g, b, a: color.a }
}

export function rgbaToHsva(color: RgbaColor): HsvaColor {
  const { h, s, v } = rgbToHsv(color.r, color.g, color.b)
  return { h, s, v, a: color.a }
}

/** 解析常见颜色字符串为 HSVA；失败返回 null */
export function parseColorToHsva(input?: string | null): HsvaColor | null {
  if (input == null) return null
  const str = String(input).trim()
  if (!str) return null

  if (str.startsWith('#')) {
    const rgba = hexToRgba(str)
    return rgba ? rgbaToHsva(rgba) : null
  }

  const rgbaMatch = str.match(
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i,
  )
  if (rgbaMatch) {
    return rgbaToHsva({
      r: Number(rgbaMatch[1]),
      g: Number(rgbaMatch[2]),
      b: Number(rgbaMatch[3]),
      a: rgbaMatch[4] != null ? Number(rgbaMatch[4]) : 1,
    })
  }

  const hslaMatch = str.match(
    /^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%(?:\s*,\s*([\d.]+))?\s*\)$/i,
  )
  if (hslaMatch) {
    const rgb = hslToRgb(
      Number(hslaMatch[1]),
      Number(hslaMatch[2]) / 100,
      Number(hslaMatch[3]) / 100,
    )
    return rgbaToHsva({
      ...rgb,
      a: hslaMatch[4] != null ? Number(hslaMatch[4]) : 1,
    })
  }

  const hsvaMatch = str.match(
    /^hsva?\(\s*([\d.]+)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?(?:\s*,\s*([\d.]+))?\s*\)$/i,
  )
  if (hsvaMatch) {
    const s = Number(hsvaMatch[2])
    const v = Number(hsvaMatch[3])
    return {
      h: Number(hsvaMatch[1]),
      s: s > 1 ? s / 100 : s,
      v: v > 1 ? v / 100 : v,
      a: hsvaMatch[4] != null ? Number(hsvaMatch[4]) : 1,
    }
  }

  return null
}

export function normalizeColorFormat(
  format?: string | null,
): ColorPickerFormat {
  const raw = String(format ?? 'hex').toLowerCase()
  if (raw === 'hsb') return 'hsv'
  if (
    raw === 'hex' ||
    raw === 'hex8' ||
    raw === 'rgb' ||
    raw === 'rgba' ||
    raw === 'hsl' ||
    raw === 'hsla' ||
    raw === 'hsv' ||
    raw === 'hsva'
  ) {
    return raw
  }
  return 'hex'
}

export function formatHsva(
  color: HsvaColor,
  format: ColorPickerFormat | string = 'hex',
  withAlpha = false,
): string {
  const fmt = normalizeColorFormat(format)
  const { r, g, b } = hsvToRgb(color.h, color.s, color.v)
  const a = clamp(color.a, 0, 1)
  const useAlpha = withAlpha || a < 1

  switch (fmt) {
    case 'hex8':
      return rgbaToHex(r, g, b, a, true)
    case 'rgb':
      return useAlpha
        ? `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(2))})`
        : `rgb(${r}, ${g}, ${b})`
    case 'rgba':
      return `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(2))})`
    case 'hsl':
    case 'hsla': {
      const { h, s, l } = rgbToHsl(r, g, b)
      const hs = Math.round(h)
      const ss = Math.round(s * 100)
      const ll = Math.round(l * 100)
      if (fmt === 'hsla' || useAlpha) {
        return `hsla(${hs}, ${ss}%, ${ll}%, ${Number(a.toFixed(2))})`
      }
      return `hsl(${hs}, ${ss}%, ${ll}%)`
    }
    case 'hsv':
    case 'hsva':
    case 'hsb': {
      const hs = Math.round(color.h)
      const ss = Math.round(color.s * 100)
      const vv = Math.round(color.v * 100)
      if (fmt === 'hsva' || useAlpha) {
        return `hsva(${hs}, ${ss}%, ${vv}%, ${Number(a.toFixed(2))})`
      }
      return `hsv(${hs}, ${ss}%, ${vv}%)`
    }
    case 'hex':
    default:
      return useAlpha ? rgbaToHex(r, g, b, a, true) : rgbaToHex(r, g, b, 1, false)
  }
}

/** 兼容旧 API */
export function normalizeHexColor(v?: string): string {
  const hsva = parseColorToHsva(v)
  if (!hsva) return '#000000'
  return formatHsva(hsva, 'hex', false)
}

export function resolveColorPickerClearable(
  props: Pick<ColorPickerBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  if (props.clearable != null) return Boolean(props.clearable)
  if (props.allowClear != null) return Boolean(props.allowClear)
  return true
}

export function resolveColorPickerShowAlpha(
  props: Pick<
    ColorPickerBaseProps,
    'showAlpha' | 'enableAlpha' | 'disabledAlpha'
  >,
): boolean {
  if (props.disabledAlpha != null) return !props.disabledAlpha
  if (props.enableAlpha != null) return Boolean(props.enableAlpha)
  if (props.showAlpha != null) return Boolean(props.showAlpha)
  return false
}

export function resolveColorPickerFormat(
  props: Pick<ColorPickerBaseProps, 'colorFormat' | 'format' | 'modes'>,
): ColorPickerFormat {
  if (props.colorFormat) return normalizeColorFormat(props.colorFormat)
  if (props.format) return normalizeColorFormat(props.format)
  if (props.modes?.length) return normalizeColorFormat(props.modes[0])
  return 'hex'
}

export function resolveColorPickerModes(
  props: Pick<ColorPickerBaseProps, 'modes' | 'colorFormat' | 'format'>,
): ColorPickerMode[] {
  if (props.modes?.length) {
    return props.modes.map((m) =>
      m === 'hsb' ? 'hsv' : (m as ColorPickerMode),
    )
  }
  const fmt = resolveColorPickerFormat(props)
  if (fmt === 'hex8') return ['hex']
  if (fmt === 'rgba') return ['rgb']
  if (fmt === 'hsla') return ['hsl']
  if (fmt === 'hsva' || fmt === 'hsb') return ['hsv']
  if (fmt === 'hex' || fmt === 'rgb' || fmt === 'hsl' || fmt === 'hsv') {
    return [fmt]
  }
  return ['hex', 'rgb', 'hsl']
}

export function resolveColorPickerPresets(
  props: Pick<
    ColorPickerBaseProps,
    'predefine' | 'swatches' | 'swatchColors' | 'presets'
  >,
): ColorPresetGroup[] {
  if (props.swatchColors === null || (Array.isArray(props.swatchColors) && props.swatchColors.length === 0)) {
    return []
  }
  if (props.presets?.length) {
    return props.presets.map((item) =>
      typeof item === 'string'
        ? { colors: [item] }
        : { label: item.label, colors: item.colors },
    )
  }
  const list =
    props.predefine ??
    props.swatches ??
    props.swatchColors ??
    undefined
  if (!list) return []
  return [{ colors: list }]
}

export function resolveColorPickerTrigger(
  props: Pick<ColorPickerBaseProps, 'trigger'>,
): ColorPickerTrigger {
  return props.trigger === 'hover' ? 'hover' : 'click'
}

export function resolveColorPickerPlacement(
  props: Pick<ColorPickerBaseProps, 'placement'>,
): ColorPickerPlacement {
  return props.placement ?? 'bottomLeft'
}

export function resolveColorPickerShowPreview(
  props: Pick<
    ColorPickerBaseProps,
    'showPreview' | 'showPrimaryColorPreview' | 'showText'
  >,
): boolean {
  if (props.showPreview != null) return Boolean(props.showPreview)
  if (props.showPrimaryColorPreview != null) {
    return Boolean(props.showPrimaryColorPreview)
  }
  return Boolean(props.showText)
}

export function resolveColorPickerActions(
  props: Pick<ColorPickerBaseProps, 'actions'>,
): ColorPickerAction[] {
  if (props.actions == null) return []
  return props.actions
}

export function resolveColorPickerValueOnClear(
  props: Pick<ColorPickerBaseProps, 'valueOnClear'>,
): string | null {
  return props.valueOnClear === undefined ? '' : props.valueOnClear
}

export function resolveColorPickerPopupClass(
  props: Pick<
    ColorPickerBaseProps,
    'popperClass' | 'popupClassName' | 'overlayClassName'
  >,
): string | undefined {
  return props.popperClass || props.popupClassName || props.overlayClassName
}

export function colorPickerClassName(
  props: Partial<ColorPickerBaseProps> & { open?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size)
  return cx(
    'yp-color-picker',
    size !== 'md' && `yp-color-picker--${size}`,
    props.disabled && 'yp-color-picker--disabled',
    props.borderless && 'yp-color-picker--borderless',
    props.open && 'yp-color-picker--open',
    extra,
  )
}

export function colorPickerDropdownClassName(
  props: Partial<ColorPickerBaseProps> = {},
  extra?: string,
): string {
  return cx(
    'yp-color-picker__dropdown',
    resolveColorPickerPopupClass(props),
    extra,
  )
}

export function colorToCss(color: HsvaColor): string {
  const { r, g, b } = hsvToRgb(color.h, color.s, color.v)
  return `rgba(${r}, ${g}, ${b}, ${color.a})`
}

export function hueGradientCss(): string {
  return 'linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)'
}

export function alphaGradientCss(color: HsvaColor): string {
  const { r, g, b } = hsvToRgb(color.h, color.s, color.v)
  return `linear-gradient(to right, rgba(${r},${g},${b},0), rgba(${r},${g},${b},1))`
}

export function svPanelBackground(h: number): string {
  const { r, g, b } = hsvToRgb(h, 1, 1)
  return `rgb(${r}, ${g}, ${b})`
}

/** 面板拖拽：根据矩形与指针位置计算 0-1 比例 */
export function pointerRatio(
  el: HTMLElement,
  clientX: number,
  clientY: number,
): { x: number; y: number } {
  const rect = el.getBoundingClientRect()
  const x = clamp((clientX - rect.left) / (rect.width || 1), 0, 1)
  const y = clamp((clientY - rect.top) / (rect.height || 1), 0, 1)
  return { x, y }
}
