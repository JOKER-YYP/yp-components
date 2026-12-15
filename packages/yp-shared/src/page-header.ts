import { cx } from './common'

/**
 * PageHeader 页头能力并集
 * - Ant Design / Ant Design Vue：title / subTitle / backIcon / breadcrumb / extra /
 *   footer / ghost / tags / avatar / @back
 * - Element Plus：icon / title(返回文案) / content(标题) / #breadcrumb #extra #default / @back
 * - Naive UI：title / subtitle / extra / on-back /
 *   slots: avatar header title subtitle extra default footer back
 * - TDesign：无独立 PageHeader（Starter 有业务封装）；本库以 Ant/EP/Naive 为主
 * @see https://ant.design/components/page-header
 * @see https://element-plus.org/zh-CN/component/page-header
 * @see https://www.naiveui.com/zh-CN/os-theme/components/page-header
 */

export interface PageHeaderBaseProps {
  /** 页面标题（Ant / Naive）；也作 EP content 回退 */
  title?: string
  /** 副标题（Naive） */
  subtitle?: string
  /** Ant subTitle 别名 */
  subTitle?: string
  /**
   * EP content：主标题文案；未设 title 时作为标题
   */
  content?: string
  /** 额外信息文案（Naive / Ant extra 字符串） */
  extra?: string
  /**
   * 是否显示返回；false 强制隐藏
   * 未设时：存在 back 监听或 backIcon 非 false 时显示
   */
  back?: boolean
  /**
   * 自定义返回图标；false 不显示返回（Ant）
   */
  backIcon?: boolean | string | null
  /**
   * 返回旁文案（EP title，默认「返回」）
   */
  backText?: string
  /**
   * 幽灵模式：透明背景（Ant，Ant Vue 默认 true）
   * @default false
   */
  ghost?: boolean
  /** 是否显示底部分割线 */
  bordered?: boolean
}

export function resolvePageHeaderTitle(
  props: Pick<PageHeaderBaseProps, 'title' | 'content'>,
): string | undefined {
  return props.title ?? props.content
}

export function resolvePageHeaderSubtitle(
  props: Pick<PageHeaderBaseProps, 'subtitle' | 'subTitle'>,
): string | undefined {
  return props.subtitle ?? props.subTitle
}

export function resolvePageHeaderBackText(
  backText?: string,
): string {
  return backText ?? '返回'
}

/**
 * 是否展示返回区
 * - back === false / backIcon === false → 隐藏
 * - back === true → 显示
 * - 否则：有 back 事件处理器时显示
 */
export function resolvePageHeaderShowBack(
  props: Pick<PageHeaderBaseProps, 'back' | 'backIcon'>,
  hasBackHandler = false,
): boolean {
  if (props.back === false) return false
  if (props.backIcon === false) return false
  if (props.back === true) return true
  return hasBackHandler
}

export function pageHeaderClassName(
  props: Partial<PageHeaderBaseProps> = {},
  options?: { hasFooter?: boolean; hasContent?: boolean },
  extra?: string,
): string {
  return cx(
    'yp-page-header',
    props.ghost && 'yp-page-header--ghost',
    props.bordered !== false && 'yp-page-header--bordered',
    options?.hasFooter && 'yp-page-header--has-footer',
    options?.hasContent && 'yp-page-header--has-content',
    extra,
  )
}
