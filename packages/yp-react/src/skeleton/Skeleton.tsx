import {
  forwardRef,
  useEffect,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  normalizeSkeletonCols,
  resolveSkeletonControl,
  resolveSkeletonStructure,
  resolveThrottleOptions,
  skeletonClassName,
  skeletonColStyle,
  type SkeletonBaseProps,
} from 'yp-shared'
import { SkeletonItem } from './SkeletonItem'

export interface SkeletonProps
  extends SkeletonBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  children?: ReactNode
  /** EP template 插槽等价：自定义骨架结构 */
  template?: ReactNode
}

function useSkeletonVisible(loading: boolean, throttle: SkeletonBaseProps['throttle'], delay?: number) {
  const [visible, setVisible] = useState(loading)
  useEffect(() => {
    const opts = resolveThrottleOptions({ loading, throttle, delay })
    let lead: ReturnType<typeof setTimeout> | null = null
    let trail: ReturnType<typeof setTimeout> | null = null

    if (loading) {
      if (opts.leading > 0) {
        if (opts.initVal) {
          setVisible(true)
        } else {
          setVisible(false)
          lead = setTimeout(() => setVisible(true), opts.leading)
        }
      } else {
        setVisible(true)
      }
    } else if (opts.trailing > 0) {
      trail = setTimeout(() => setVisible(false), opts.trailing)
    } else {
      setVisible(false)
    }

    return () => {
      if (lead) clearTimeout(lead)
      if (trail) clearTimeout(trail)
    }
  }, [loading, throttle, delay])

  return visible
}

function BlockInner({ structure }: { structure: ReturnType<typeof resolveSkeletonStructure> }) {
  const b = structure.block
  if (!b) return null
  const style: CSSProperties = {}
  if (b.width) style.width = b.width
  if (b.height) style.height = b.height
  if (!b.width && typeof b.size === 'number') style.width = `${b.size}px`
  if (b.circle) {
    if (!style.height && style.width) style.height = style.width
    else if (!style.height && typeof b.size === 'number') style.height = `${b.size}px`
  }
  return (
    <div
      className={[
        'yp-skeleton__block',
        b.circle && 'yp-skeleton__block--circle',
        b.round && 'yp-skeleton__block--round',
        b.text && 'yp-skeleton__block--text',
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
    />
  )
}

function ClassicInner({ structure }: { structure: ReturnType<typeof resolveSkeletonStructure> }) {
  return (
    <>
      {structure.avatar ? (
        <div className="yp-skeleton__header">
          <div
            className={[
              'yp-skeleton__avatar',
              structure.avatar.shape === 'square' && 'yp-skeleton__avatar--square',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{ width: structure.avatar.size, height: structure.avatar.size }}
          />
        </div>
      ) : null}
      <div className="yp-skeleton__content">
        {structure.title ? (
          <div className="yp-skeleton__title" style={{ width: structure.title.width }} />
        ) : null}
        {structure.paragraph ? (
          <ul className="yp-skeleton__paragraph">
            {structure.paragraph.widths.map((w, i) => (
              <li key={i} style={{ width: w }} />
            ))}
          </ul>
        ) : null}
      </div>
    </>
  )
}

function RowColInner({
  rowCol,
}: {
  rowCol: NonNullable<ReturnType<typeof resolveSkeletonStructure>['rowCol']>
}) {
  return (
    <>
      {rowCol.map((row, ri) => (
        <div key={ri} className="yp-skeleton__row">
          {normalizeSkeletonCols(row).map((col, ci) => (
            <div
              key={ci}
              className={`yp-skeleton__col yp-skeleton__col--${col.type || 'text'}`}
              style={skeletonColStyle(col)}
            >
              {col.content || ''}
            </div>
          ))}
        </div>
      ))}
    </>
  )
}

const SkeletonRoot = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  {
    active = true,
    animated,
    animation,
    avatar = false,
    title = true,
    paragraph = true,
    rows = 3,
    round,
    sharp,
    theme,
    loading = true,
    throttle,
    delay,
    count = 1,
    repeat,
    rowCol,
    text,
    circle,
    width,
    height,
    size,
    className,
    customClass,
    template,
    children,
    style,
    ...rest
  },
  ref,
) {
  const props: SkeletonBaseProps = {
    active,
    animated,
    animation,
    avatar,
    title,
    paragraph,
    rows,
    round,
    sharp,
    theme,
    loading,
    throttle,
    delay,
    count,
    repeat,
    rowCol,
    text,
    circle,
    width,
    height,
    size,
    className,
    customClass,
  }

  const show = useSkeletonVisible(loading !== false, throttle, delay)
  const structure = resolveSkeletonStructure(props)
  const control = resolveSkeletonControl(props)

  if (!show) return <>{children}</>

  const nodes = Array.from({ length: control.count }, (_, n) => {
    let body: ReactNode = null
    if (template) body = template
    else if (structure.mode === 'block') body = <BlockInner structure={structure} />
    else if (structure.mode === 'rowCol' || structure.mode === 'preset') {
      body = <RowColInner rowCol={structure.rowCol || []} />
    } else body = <ClassicInner structure={structure} />

    return (
      <div
        key={n}
        {...(n === 0 ? rest : {})}
        ref={n === 0 ? ref : undefined}
        className={skeletonClassName(props)}
        style={n === 0 ? style : undefined}
      >
        {body}
      </div>
    )
  })

  return <>{nodes}</>
})

SkeletonRoot.displayName = 'YpSkeleton'

export const Skeleton = Object.assign(SkeletonRoot, { Item: SkeletonItem })
export default Skeleton
