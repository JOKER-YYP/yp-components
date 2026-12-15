import { cx } from './common'

/**
 * Carousel 走马灯能力并集（交互/结构主对齐 Swiper，能力并集 TD/Ant/EP/Naive）
 * @see https://www.swiper.com.cn/api/index.html
 *
 * - Swiper：direction / speed / loop / autoplay / navigation / pagination /
 *          effect / slidesPerView / spaceBetween / centeredSlides /
 *          allowTouchMove / grabCursor / keyboard / mousewheel / autoHeight /
 *          initialSlide / slideNext·slidePrev·slideTo
 * - TD Swiper：animation / autoplay / interval / duration / direction / loop /
 *             navigation(placement,showSlideBtn,type,size) / stopOnHover /
 *             trigger / type(card) / cardScale / current
 * - Ant：autoplay / autoplaySpeed / dots / arrows / effect(scrollx|fade) /
 *        dotPlacement / infinite / speed / vertical / adaptiveHeight /
 *        afterChange·beforeChange / draggable
 * - EP：height / initial-index / trigger / autoplay / interval /
 *       indicator-position / arrow / type / loop / direction /
 *       pause-on-hover / change / setActiveItem·prev·next
 * - Naive：autoplay / interval / slides-per-view / space-between / loop /
 *         show-arrow / show-dots / dot-placement / effect / draggable
 */

export type CarouselDirection = 'horizontal' | 'vertical'

/** slide≈scrollx；fade 渐隐；coverflow 3D 环形木马（对齐 Swiper） */
export type CarouselEffect = 'slide' | 'fade' | 'scrollx' | 'coverflow'

export type CarouselType = 'default' | 'card'

/** coverflow 参数（亦可拆成 coverflowRotate / coverflowDepth 等独立 prop） */
export interface CarouselCoverflowConfig {
  /** Y 轴旋转角度，默认 45 */
  rotate?: number
  /** Z 轴纵深，默认 140 */
  depth?: number
  /** 额外水平拉伸(px)，默认 0 */
  stretch?: number
  /** 侧卡缩放衰减，默认 0.85（中心为 1） */
  scale?: number
  /** 强度乘数，默认 1 */
  modifier?: number
}

/** 箭头显示时机；boolean 兼容旧 API */
export type CarouselArrowMode = boolean | 'always' | 'hover' | 'never'

export type CarouselTrigger = 'click' | 'hover'

export type CarouselPaginationType =
  | 'bullets'
  | 'dots'
  | 'dots-bar'
  | 'bars'
  | 'fraction'
  | 'progressbar'

export type CarouselDotPlacement =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'start'
  | 'end'

export type CarouselIndicatorPosition = '' | 'inside' | 'outside' | 'none'

export type CarouselNavSize = 'small' | 'medium' | 'large'

export type CarouselChangeSource =
  | 'autoplay'
  | 'click'
  | 'hover'
  | 'touch'
  | 'keyboard'
  | 'mousewheel'
  | 'api'

export interface CarouselAutoplayConfig {
  /** Swiper delay；默认取 interval / autoplaySpeed */
  delay?: number
  disableOnInteraction?: boolean
  pauseOnMouseEnter?: boolean
  stopOnLastSlide?: boolean
  reverseDirection?: boolean
  waitForTransition?: boolean
}

export interface CarouselNavigationConfig {
  enabled?: boolean
  /** TD showSlideBtn / EP arrow */
  showSlideBtn?: 'always' | 'hover' | 'never'
  hideOnClick?: boolean
}

export interface CarouselPaginationConfig {
  enabled?: boolean
  /** bullets/dots 圆点；dots-bar/bars 条；fraction 分式；progressbar 进度条 */
  type?: CarouselPaginationType
  clickable?: boolean
  placement?: 'inside' | 'outside'
  size?: CarouselNavSize
  dynamicBullets?: boolean
}

export interface CarouselBaseProps {
  /** 当前索引（受控）；TD current / v-model */
  current?: number
  modelValue?: number
  defaultCurrent?: number
  /** Swiper initialSlide / EP initial-index */
  initialSlide?: number
  initialIndex?: number

  direction?: CarouselDirection
  /** Ant vertical → direction */
  vertical?: boolean
  height?: string | number
  /** Swiper autoHeight / Ant adaptiveHeight */
  autoHeight?: boolean
  adaptiveHeight?: boolean

  effect?: CarouselEffect
  /** TD animation */
  animation?: 'slide' | 'fade'
  /** 动画时长 ms；Swiper speed / TD duration */
  speed?: number
  duration?: number
  /** default | card（EP/TD） */
  type?: CarouselType
  cardScale?: number
  /** coverflow 配置对象，或配合 effect="coverflow" */
  coverflow?: boolean | CarouselCoverflowConfig
  coverflowRotate?: number
  coverflowDepth?: number
  coverflowStretch?: number
  coverflowScale?: number

  loop?: boolean
  /** Ant infinite */
  infinite?: boolean
  /**
   * 循环换页方式（仅 loop=true 时生效）
   * - seamless：无缝衔接下一张（默认，对齐 Swiper）
   * - rewind：从末页回弹动画翻回首页
   */
  loopMode?: 'seamless' | 'rewind'
  /** true 等同 loopMode='rewind' */
  rewind?: boolean

  autoplay?: boolean | CarouselAutoplayConfig
  /** Ant */
  autoplaySpeed?: number
  /** EP/TD interval */
  interval?: number
  /** EP pause-on-hover */
  pauseOnHover?: boolean
  /** TD stopOnHover */
  stopOnHover?: boolean

  /** 箭头：boolean 或 always|hover|never */
  arrows?: CarouselArrowMode
  /** EP arrow */
  arrow?: CarouselArrowMode
  navigation?: boolean | CarouselNavigationConfig
  /** Naive */
  showArrow?: boolean

  dots?: boolean
  pagination?: boolean | CarouselPaginationConfig
  /** EP indicator-position */
  indicatorPosition?: CarouselIndicatorPosition
  /** Ant */
  dotPlacement?: CarouselDotPlacement
  /** @deprecated Ant → dotPlacement */
  dotPosition?: CarouselDotPlacement | 'left' | 'right'
  /** Naive */
  showDots?: boolean
  /** 指示器触发：hover | click（TD/EP） */
  trigger?: CarouselTrigger

  /** Swiper / Naive */
  slidesPerView?: number
  slidesPerGroup?: number
  spaceBetween?: number
  centeredSlides?: boolean

  allowTouchMove?: boolean
  /** Ant / Naive */
  draggable?: boolean
  grabCursor?: boolean
  threshold?: number
  resistanceRatio?: number
  touchRatio?: number
  keyboard?: boolean
  mousewheel?: boolean
  enabled?: boolean
}

export interface CarouselResolvedAutoplay {
  enabled: boolean
  delay: number
  disableOnInteraction: boolean
  pauseOnMouseEnter: boolean
  stopOnLastSlide: boolean
  reverseDirection: boolean
}

export interface CarouselResolvedNav {
  showArrows: boolean
  arrowMode: 'always' | 'hover' | 'never'
}

export interface CarouselResolvedPagination {
  enabled: boolean
  type: CarouselPaginationType
  clickable: boolean
  placement: 'inside' | 'outside'
  size: CarouselNavSize
  /** 归一化后的方位：top|bottom|left|right */
  placementSide: 'top' | 'bottom' | 'left' | 'right'
}

export function resolveCarouselDirection(
  props: Pick<CarouselBaseProps, 'direction' | 'vertical' | 'dotPlacement' | 'dotPosition'>,
): CarouselDirection {
  if (props.direction === 'vertical' || props.direction === 'horizontal') {
    return props.direction
  }
  if (props.vertical) return 'vertical'
  const place = props.dotPlacement ?? props.dotPosition
  if (place === 'left' || place === 'right' || place === 'start' || place === 'end') {
    return 'vertical'
  }
  return 'horizontal'
}

export function resolveCarouselEffect(
  props: Pick<CarouselBaseProps, 'effect' | 'animation' | 'coverflow'>,
): 'slide' | 'fade' | 'coverflow' {
  if (props.coverflow === true || typeof props.coverflow === 'object') {
    return 'coverflow'
  }
  const raw = props.effect ?? props.animation ?? 'slide'
  if (raw === 'fade') return 'fade'
  if (raw === 'coverflow') return 'coverflow'
  return 'slide'
}

export interface CarouselResolvedCoverflow {
  rotate: number
  depth: number
  stretch: number
  scale: number
  modifier: number
}

export function resolveCarouselCoverflow(
  props: Pick<
    CarouselBaseProps,
    | 'coverflow'
    | 'coverflowRotate'
    | 'coverflowDepth'
    | 'coverflowStretch'
    | 'coverflowScale'
  >,
): CarouselResolvedCoverflow {
  const cfg =
    typeof props.coverflow === 'object' && props.coverflow
      ? props.coverflow
      : null
  return {
    rotate: props.coverflowRotate ?? cfg?.rotate ?? 45,
    depth: props.coverflowDepth ?? cfg?.depth ?? 140,
    stretch: props.coverflowStretch ?? cfg?.stretch ?? 0,
    scale: props.coverflowScale ?? cfg?.scale ?? 0.85,
    modifier: cfg?.modifier ?? 1,
  }
}

/** 按相对中心偏移量生成 coverflow 3D transform（对齐 Swiper coverflow） */
export function carouselCoverflowSlideStyle(
  offset: number,
  config: CarouselResolvedCoverflow,
  vertical = false,
): { transform: string; zIndex: number } {
  const m = offset * config.modifier
  const abs = Math.abs(m)
  const rotate = m * config.rotate
  const tz = -config.depth * abs
  const stretch = m * config.stretch
  const scale = Math.max(0.001, 1 - (1 - config.scale) * abs)
  const zIndex = Math.max(0, Math.round(20 - abs * 4))
  if (vertical) {
    return {
      transform: `translate3d(0, ${stretch}px, ${tz}px) rotateX(${-rotate}deg) scale(${scale})`,
      zIndex,
    }
  }
  return {
    transform: `translate3d(${stretch}px, 0, ${tz}px) rotateY(${-rotate}deg) scale(${scale})`,
    zIndex,
  }
}

export function resolveCarouselSpeed(
  props: Pick<CarouselBaseProps, 'speed' | 'duration'>,
): number {
  const n = props.speed ?? props.duration
  return typeof n === 'number' && n >= 0 ? n : 300
}

export function resolveCarouselLoop(
  props: Pick<CarouselBaseProps, 'loop' | 'infinite'>,
): boolean {
  /**
   * 默认开启循环。
   * 注意：Vue 3 未传入的 boolean 会铸成 false，不能把 infinite===false
   * 当成显式关闭（会误伤 withDefaults(loop:true)）。
   * 关闭请用 :loop="false"；Ant 别名开启用 :infinite="true"。
   */
  if (props.loop === false) return false
  if (props.loop === true) return true
  if (props.infinite === true) return true
  return true
}

/** 是否使用回弹循环（非无缝）；默认 false */
export function resolveCarouselRewind(
  props: Pick<CarouselBaseProps, 'loopMode' | 'rewind'>,
): boolean {
  if (props.loopMode === 'rewind' || props.rewind === true) return true
  if (props.loopMode === 'seamless') return false
  return false
}

export function resolveCarouselAutoplay(
  props: Pick<
    CarouselBaseProps,
    | 'autoplay'
    | 'autoplaySpeed'
    | 'interval'
    | 'pauseOnHover'
    | 'stopOnHover'
  >,
): CarouselResolvedAutoplay {
  const cfg = typeof props.autoplay === 'object' && props.autoplay ? props.autoplay : null
  const enabled =
    cfg != null
      ? true
      : props.autoplay === true
        ? true
        : props.autoplay === false
          ? false
          : false
  const delay =
    cfg?.delay ??
    props.interval ??
    props.autoplaySpeed ??
    3000
  const pauseOnMouseEnter =
    cfg?.pauseOnMouseEnter ??
    props.pauseOnHover ??
    props.stopOnHover ??
    true
  return {
    enabled,
    delay: Math.max(0, delay),
    disableOnInteraction: cfg?.disableOnInteraction ?? false,
    pauseOnMouseEnter,
    stopOnLastSlide: cfg?.stopOnLastSlide ?? false,
    reverseDirection: cfg?.reverseDirection ?? false,
  }
}

function normalizeArrowMode(
  value: CarouselArrowMode | undefined,
): 'always' | 'hover' | 'never' | null {
  if (value === true) return 'always'
  if (value === false) return 'never'
  if (value === 'always' || value === 'hover' || value === 'never') return value
  return null
}

export function resolveCarouselNavigation(
  props: Pick<
    CarouselBaseProps,
    'arrows' | 'arrow' | 'navigation' | 'showArrow'
  >,
): CarouselResolvedNav {
  /**
   * Vue 3 对未传的 boolean / boolean|object prop 会铸成 false，
   * 不能把 navigation===false、showArrow===false 直接当成「显式关闭」。
   * 优先级：arrow/arrows > navigation 对象 > showArrow===true > 默认 hover。
   * 关闭请用 arrow="never" / :arrow="false" / navigation.enabled=false。
   */
  const fromArrow =
    normalizeArrowMode(props.arrow) ?? normalizeArrowMode(props.arrows)
  if (fromArrow) {
    return { showArrows: fromArrow !== 'never', arrowMode: fromArrow }
  }

  const navCfg =
    typeof props.navigation === 'object' && props.navigation
      ? props.navigation
      : null
  if (navCfg) {
    if (navCfg.enabled === false) {
      return { showArrows: false, arrowMode: 'never' }
    }
    const fromNav = navCfg.showSlideBtn
    if (fromNav === 'always' || fromNav === 'hover' || fromNav === 'never') {
      return { showArrows: fromNav !== 'never', arrowMode: fromNav }
    }
  }

  if (props.showArrow === true || props.navigation === true) {
    return {
      showArrows: true,
      arrowMode: props.showArrow === true ? 'always' : 'hover',
    }
  }

  return { showArrows: true, arrowMode: 'hover' }
}

function mapDotPlacement(
  place?: CarouselDotPlacement | 'left' | 'right' | null,
  direction: CarouselDirection = 'horizontal',
): 'top' | 'bottom' | 'left' | 'right' {
  if (place === 'start') return direction === 'vertical' ? 'left' : 'top'
  if (place === 'end') return direction === 'vertical' ? 'right' : 'bottom'
  if (place === 'top' || place === 'bottom' || place === 'left' || place === 'right') {
    return place
  }
  return direction === 'vertical' ? 'right' : 'bottom'
}

export function resolveCarouselPagination(
  props: Pick<
    CarouselBaseProps,
    | 'dots'
    | 'pagination'
    | 'indicatorPosition'
    | 'dotPlacement'
    | 'dotPosition'
    | 'showDots'
    | 'direction'
    | 'vertical'
  >,
): CarouselResolvedPagination {
  const direction = resolveCarouselDirection(props)
  const disabled = (): CarouselResolvedPagination => ({
    enabled: false,
    type: 'bullets',
    clickable: true,
    placement: 'inside',
    size: 'medium',
    placementSide: mapDotPlacement(null, direction),
  })

  /**
   * Vue 3 会把未传入的 boolean / boolean|object 铸成 false。
   * 因此不能把 pagination===false、showDots===false 直接当「显式关闭」。
   * 关闭请用：:dots="false" / indicator-position="none" / :pagination="{ enabled: false }"
   */
  if (props.indicatorPosition === 'none') return disabled()
  if (props.dots === false) return disabled()

  const cfg =
    typeof props.pagination === 'object' && props.pagination
      ? props.pagination
      : null
  if (cfg?.enabled === false) return disabled()

  // showDots 仅在未用 dots 开启时作为 Naive 别名关闭开关
  if (props.showDots === false && props.dots !== true) return disabled()

  let type: CarouselPaginationType = cfg?.type ?? 'bullets'
  if (type === 'dots') type = 'bullets'
  if (type === 'bars') type = 'dots-bar'

  const placement: 'inside' | 'outside' =
    props.indicatorPosition === 'outside' || cfg?.placement === 'outside'
      ? 'outside'
      : 'inside'

  const placementSide = mapDotPlacement(
    props.dotPlacement ?? props.dotPosition ?? null,
    direction,
  )

  return {
    enabled: true,
    type,
    clickable: cfg?.clickable !== false,
    placement,
    size: cfg?.size ?? 'medium',
    placementSide,
  }
}

export function resolveCarouselInitialIndex(
  props: Pick<
    CarouselBaseProps,
    'current' | 'modelValue' | 'defaultCurrent' | 'initialSlide' | 'initialIndex'
  >,
): number {
  const n =
    props.modelValue ??
    props.current ??
    props.defaultCurrent ??
    props.initialSlide ??
    props.initialIndex ??
    0
  return typeof n === 'number' && n >= 0 ? Math.floor(n) : 0
}

export function resolveCarouselHeight(
  height?: string | number,
): string | undefined {
  if (height == null || height === '') return undefined
  if (typeof height === 'number') return `${height}px`
  return height
}

export function clampCarouselIndex(
  index: number,
  length: number,
  loop: boolean,
): number {
  if (length <= 0) return 0
  if (loop) {
    const m = index % length
    return m < 0 ? m + length : m
  }
  return Math.max(0, Math.min(length - 1, index))
}

export function carouselClassName(
  props?: Partial<CarouselBaseProps> & {
    direction?: CarouselDirection
    effect?: 'slide' | 'fade' | 'coverflow'
    type?: CarouselType
    arrowMode?: 'always' | 'hover' | 'never'
    paginationType?: CarouselPaginationType
    paginationPlacement?: 'inside' | 'outside'
    paginationSide?: 'top' | 'bottom' | 'left' | 'right'
    grabbing?: boolean
    animating?: boolean
  },
  extra?: string,
): string {
  const direction = props?.direction ?? resolveCarouselDirection(props ?? {})
  const effect = props?.effect ?? resolveCarouselEffect(props ?? {})
  const type = props?.type ?? 'default'
  const arrowMode = props?.arrowMode ?? 'hover'
  const pagType = props?.paginationType ?? 'bullets'
  const pagPlace = props?.paginationPlacement ?? 'inside'
  const pagSide = props?.paginationSide ?? 'bottom'
  return cx(
    'yp-carousel',
    `yp-carousel--${direction}`,
    `yp-carousel--${effect}`,
    type === 'card' && 'yp-carousel--card',
    effect === 'coverflow' && 'yp-carousel--coverflow',
    arrowMode === 'hover' && 'yp-carousel--arrow-hover',
    arrowMode === 'always' && 'yp-carousel--arrow-always',
    arrowMode === 'never' && 'yp-carousel--arrow-never',
    `yp-carousel--pag-${pagType}`,
    `yp-carousel--pag-${pagPlace}`,
    `yp-carousel--pag-${pagSide}`,
    props?.grabCursor && 'yp-carousel--grab',
    props?.grabbing && 'yp-carousel--grabbing',
    props?.animating && 'yp-carousel--animating',
    props?.autoHeight || props?.adaptiveHeight ? 'yp-carousel--auto-height' : '',
    extra,
  )
}

export function carouselSlideClassName(
  opts: {
    active?: boolean
    prev?: boolean
    next?: boolean
    duplicate?: boolean
  },
  extra?: string,
): string {
  return cx(
    'yp-carousel__slide',
    opts.active && 'yp-carousel__slide--active',
    opts.prev && 'yp-carousel__slide--prev',
    opts.next && 'yp-carousel__slide--next',
    opts.duplicate && 'yp-carousel__slide--duplicate',
    extra,
  )
}
