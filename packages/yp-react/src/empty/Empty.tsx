import {
  forwardRef,
  useMemo,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  EMPTY_IMAGE_DEFAULT,
  EMPTY_IMAGE_SIMPLE,
  emptyClassName,
  emptyPresetSvg,
  resolveEmptyClassName,
  resolveEmptyDescription,
  resolveEmptyImage,
  resolveEmptyImageSize,
  resolveEmptySceneType,
  resolveEmptyShowDescription,
  resolveEmptySize,
  type EmptyBaseProps,
  type EmptyImagePreset,
  type EmptySceneTypeInput,
  type EmptySizeInput,
} from 'yp-shared'

export interface EmptyProps
  extends Omit<EmptyBaseProps, 'image' | 'description' | 'title' | 'imageStyle'>,
    Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  children?: ReactNode
  description?: ReactNode
  title?: ReactNode
  image?: EmptyImagePreset | false | string | ReactNode
  imageSize?: number
  imageStyle?: CSSProperties
  showIcon?: boolean
  showImage?: boolean
  showDescription?: boolean
  size?: EmptySizeInput
  type?: EmptySceneTypeInput
  action?: ReactNode
  extra?: ReactNode
  footer?: ReactNode
}

function EmptyImage({
  image,
  showIcon,
  showImage,
  type,
}: Pick<EmptyProps, 'image' | 'showIcon' | 'showImage' | 'type'>) {
  const state = resolveEmptyImage({
    image: image === true ? undefined : image,
    showIcon,
    showImage,
    type,
  })
  if (state.mode === 'none') return null
  if (state.mode === 'url') {
    return <img src={state.url} alt="" draggable={false} />
  }
  if (state.mode === 'preset') {
    return (
      <span
        className="yp-empty__preset"
        dangerouslySetInnerHTML={{ __html: emptyPresetSvg(state.preset) }}
      />
    )
  }
  return <>{state.value as ReactNode}</>
}

const EmptyInner = forwardRef<HTMLDivElement, EmptyProps>(function Empty(props, ref) {
  const {
    description,
    title,
    image,
    imageSize,
    imageStyle,
    showIcon,
    showImage,
    showDescription,
    size,
    type,
    className,
    customClass,
    style,
    children,
    action,
    extra,
    footer,
    ...rest
  } = props

  const sizeToken = resolveEmptySize(size)
  const scene = resolveEmptySceneType(type)
  const descriptionText =
    typeof description === 'string' || description == null
      ? resolveEmptyDescription({ description: description ?? undefined })
      : ''
  const showDesc = resolveEmptyShowDescription({
    showDescription,
    description: typeof description === 'string' ? description : undefined,
  })
  const imageWidth = resolveEmptyImageSize({ imageSize, size })
  const extraClass = resolveEmptyClassName({ className, customClass })
  const imageState = resolveEmptyImage({
    image: image === true ? undefined : image,
    showIcon,
    showImage,
    type,
  })

  const rootStyle = useMemo(() => {
    const next: CSSProperties = { ...style }
    if (imageWidth != null) {
      ;(next as Record<string, string>)['--yp-empty-image-width'] = `${imageWidth}px`
    }
    return next
  }, [style, imageWidth])

  const mergedImageStyle = useMemo(() => {
    const next: CSSProperties = { ...imageStyle }
    if (imageWidth != null) next.width = imageWidth
    return next
  }, [imageStyle, imageWidth])

  const footerNode = extra ?? action ?? footer ?? children
  const descNode =
    typeof description === 'string' || description == null ? descriptionText : description

  return (
    <div
      {...rest}
      ref={ref}
      role="status"
      className={emptyClassName({ size: sizeToken, scene }, extraClass)}
      style={rootStyle}
    >
      {imageState.mode !== 'none' ? (
        <div className="yp-empty__image" style={mergedImageStyle}>
          <EmptyImage image={image} showIcon={showIcon} showImage={showImage} type={type} />
        </div>
      ) : null}
      {title ? <div className="yp-empty__title">{title}</div> : null}
      {showDesc && descNode ? <div className="yp-empty__description">{descNode}</div> : null}
      {footerNode ? <div className="yp-empty__footer">{footerNode}</div> : null}
    </div>
  )
})

EmptyInner.displayName = 'YpEmpty'

type EmptyComponent = typeof EmptyInner & {
  PRESENTED_IMAGE_DEFAULT: typeof EMPTY_IMAGE_DEFAULT
  PRESENTED_IMAGE_SIMPLE: typeof EMPTY_IMAGE_SIMPLE
}

export const Empty = EmptyInner as EmptyComponent
Empty.PRESENTED_IMAGE_DEFAULT = EMPTY_IMAGE_DEFAULT
Empty.PRESENTED_IMAGE_SIMPLE = EMPTY_IMAGE_SIMPLE

export default Empty
