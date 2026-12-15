import {
  Children,
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ImgHTMLAttributes,
  type ReactNode,
} from 'react'
import {
  avatarClassName,
  avatarColorStyle,
  avatarGroupClassName,
  avatarSizeStyle,
  avatarTextFromChildren,
  computeAvatarTextScale,
  resolveAvatarGroupMax,
  resolveAvatarObjectFit,
  resolveAvatarSize,
  resolveAvatarSrc,
  type AvatarBaseProps,
  type AvatarGroupBaseProps,
  type AvatarGroupContextValue,
  type AvatarObjectFit,
  type AvatarShape,
  type AvatarSizeInput,
} from 'yp-shared'

const AvatarGroupCtx = createContext<AvatarGroupContextValue | null>(null)

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export interface AvatarProps extends AvatarBaseProps, Omit<HTMLAttributes<HTMLSpanElement>, 'color'> {
  children?: ReactNode
  /** 图标内容（对齐 Ant/EP/TD icon） */
  icon?: ReactNode
  onError?: (e: React.SyntheticEvent<HTMLImageElement>) => void
  onLoad?: (e: React.SyntheticEvent<HTMLImageElement>) => void
  imgProps?: ImgHTMLAttributes<HTMLImageElement>
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  {
    size: sizeProp,
    shape: shapeProp,
    src,
    image,
    srcSet,
    alt,
    crossOrigin,
    draggable,
    fit,
    objectFit,
    gap = 4,
    color,
    textColor,
    bordered = false,
    fallbackSrc,
    hideOnLoadFailed = false,
    lazy = false,
    icon,
    className,
    style,
    children,
    onError,
    onLoad,
    imgProps,
    ...rest
  },
  ref,
) {
  const group = useContext(AvatarGroupCtx)
  const size = sizeProp ?? group?.size ?? 'md'
  const shape = (shapeProp ?? group?.shape ?? 'circle') as AvatarShape
  const resolved = resolveAvatarSize(size)
  const resolvedSrc = resolveAvatarSrc({ src, image })
  const fitValue = resolveAvatarObjectFit({ fit, objectFit })

  const [imgErr, setImgErr] = useState(false)
  const [usingFallback, setUsingFallback] = useState(false)
  const [textScale, setTextScale] = useState(1)
  const textRef = useRef<HTMLSpanElement>(null)
  const rootRef = useRef<HTMLSpanElement | null>(null)

  const setRefs = useCallback(
    (node: HTMLSpanElement | null) => {
      rootRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) (ref as { current: HTMLSpanElement | null }).current = node
    },
    [ref],
  )

  useEffect(() => {
    setImgErr(false)
    setUsingFallback(false)
  }, [resolvedSrc, srcSet, fallbackSrc])

  const displaySrc = usingFallback && fallbackSrc ? fallbackSrc : resolvedSrc
  const showImage = Boolean(displaySrc) && !imgErr
  const hasIcon = Boolean(icon) && !showImage

  const updateTextScale = useCallback(() => {
    const el = textRef.current
    const parent = rootRef.current
    if (!el || !parent || showImage || hasIcon) {
      setTextScale(1)
      return
    }
    setTextScale(computeAvatarTextScale(el.offsetWidth, parent.offsetWidth, gap))
  }, [gap, showImage, hasIcon])

  useIsomorphicLayoutEffect(() => {
    updateTextScale()
    const el = textRef.current
    const parent = rootRef.current
    if (!el || !parent || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => updateTextScale())
    ro.observe(el)
    ro.observe(parent)
    return () => ro.disconnect()
  }, [updateTextScale, children, alt, size])

  const rootStyle: CSSProperties = {
    ...avatarSizeStyle(size),
    ...avatarColorStyle({ color, textColor }),
    ...style,
  }

  const handleError: ImgHTMLAttributes<HTMLImageElement>['onError'] = (e) => {
    onError?.(e)
    if (!usingFallback && fallbackSrc && displaySrc !== fallbackSrc) {
      setUsingFallback(true)
      setImgErr(false)
      return
    }
    // hideOnLoadFailed 与默认行为一致：隐藏坏图并回退
    setImgErr(true)
    void hideOnLoadFailed
  }

  const handleLoad: ImgHTMLAttributes<HTMLImageElement>['onLoad'] = (e) => {
    onLoad?.(e)
  }

  let content: ReactNode
  if (showImage && displaySrc) {
    content = (
      <img
        {...imgProps}
        src={displaySrc}
        srcSet={srcSet}
        alt={alt ?? ''}
        crossOrigin={crossOrigin}
        draggable={draggable}
        loading={lazy ? 'lazy' : undefined}
        style={{ objectFit: fitValue as CSSProperties['objectFit'], ...imgProps?.style }}
        onError={handleError}
        onLoad={handleLoad}
      />
    )
  } else if (hasIcon) {
    content = <span className="yp-avatar__icon">{icon}</span>
  } else {
    const text = children ?? avatarTextFromChildren(alt)
    content = (
      <span
        ref={textRef}
        className="yp-avatar__text"
        style={{ transform: textScale === 1 ? undefined : `scale(${textScale})` }}
      >
        {text}
      </span>
    )
  }

  return (
    <span
      {...rest}
      ref={setRefs}
      className={avatarClassName(
        {
          size,
          sizeToken: resolved.token,
          shape,
          bordered,
          hasIcon,
          isImage: showImage,
        },
        className,
      )}
      style={rootStyle}
    >
      {content}
    </span>
  )
})
Avatar.displayName = 'YpAvatar'

export interface AvatarGroupProps
  extends AvatarGroupBaseProps,
    HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
}

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  {
    gap = -8,
    max,
    maxCount,
    size,
    shape,
    cascading = 'right-up',
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const ctx = useMemo(() => ({ size, shape }), [size, shape])
  const arr = Children.toArray(children)
  const maxN = resolveAvatarGroupMax({ max, maxCount })
  const visible = maxN != null ? arr.slice(0, maxN) : arr
  const restN = maxN != null ? Math.max(0, arr.length - maxN) : 0
  const sizeResolved = resolveAvatarSize(size ?? 'md')

  return (
    <AvatarGroupCtx.Provider value={ctx}>
      <div
        {...rest}
        ref={ref}
        className={avatarGroupClassName({ cascading }, className)}
        style={{ ...style, ['--yp-avatar-gap' as string]: String(gap) }}
      >
        {visible}
        {restN > 0 ? (
          <span
            className={avatarClassName({
              size: size ?? 'md',
              sizeToken: sizeResolved.token,
              shape: shape ?? 'circle',
            }, 'yp-avatar--overflow')}
            style={avatarSizeStyle(size)}
          >
            +{restN}
          </span>
        ) : null}
      </div>
    </AvatarGroupCtx.Provider>
  )
})
AvatarGroup.displayName = 'YpAvatarGroup'

export type { AvatarSizeInput, AvatarShape, AvatarObjectFit }
export default Avatar
