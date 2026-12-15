import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react'
import {
  resolveSkeletonItemVariant,
  skeletonItemClassName,
  skeletonItemStyle,
  type SkeletonItemBaseProps,
} from 'yp-shared'

export interface SkeletonItemProps
  extends SkeletonItemBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> {}

const IMAGE_PATH =
  'M19 5v14H5V5h14zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4.86 8.86l-3 3.87L9 13.14 6 17h12l-3.86-5.14z'

export const SkeletonItem = forwardRef<HTMLDivElement, SkeletonItemProps>(function SkeletonItem(
  {
    variant = 'text',
    active,
    animated,
    animation,
    round,
    circle,
    block,
    width,
    height,
    size,
    shape,
    className,
    customClass,
    style,
    ...rest
  },
  ref,
) {
  const props = {
    variant,
    active,
    animated,
    animation,
    round,
    circle,
    block,
    width,
    height,
    size,
    shape,
    className,
    customClass,
  }
  const v = resolveSkeletonItemVariant(props)
  const mergedStyle: CSSProperties = { ...skeletonItemStyle(props), ...(style as CSSProperties) }

  return (
    <div {...rest} ref={ref} className={skeletonItemClassName(props)} style={mergedStyle}>
      {v === 'image' ? (
        <svg viewBox="0 0 24 24" className="yp-skeleton-item__image-icon" aria-hidden>
          <path d={IMAGE_PATH} fill="currentColor" />
        </svg>
      ) : null}
    </div>
  )
})
SkeletonItem.displayName = 'YpSkeletonItem'

export default SkeletonItem
