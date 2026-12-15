import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  normalizeSegmentedOptions,
  resolveSegmentedDirection,
  resolveSegmentedFieldNames,
  resolveSegmentedShape,
  resolveSegmentedSize,
  resolveSegmentedValue,
  resolveSegmentedVariant,
  segmentedClassName,
  segmentedItemClassName,
  type NormalizedSegmentedOption,
  type SegmentedBaseProps,
  type SegmentedValue,
} from 'yp-shared'

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

export interface SegmentedProps
  extends SegmentedBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  value?: SegmentedValue
  defaultValue?: SegmentedValue
  onChange?: (v: SegmentedValue) => void
  /** 自定义选项渲染（对齐 EP 默认插槽） */
  renderOption?: (ctx: {
    item: NormalizedSegmentedOption['raw']
    option: NormalizedSegmentedOption
    index: number
    selected: boolean
  }) => ReactNode
}

export const Segmented = forwardRef<HTMLDivElement, SegmentedProps>(function Segmented(
  {
    options = [],
    value,
    defaultValue,
    size = 'md',
    block = false,
    disabled = false,
    shape = 'default',
    direction,
    vertical = false,
    orientation,
    variant = 'default',
    name,
    fieldNames,
    props: fieldProps,
    className,
    style,
    onChange,
    renderOption,
    ...rest
  },
  ref,
) {
  const autoId = useId()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [thumbStyle, setThumbStyle] = useState<CSSProperties>({})
  const [showThumb, setShowThumb] = useState(false)
  const [uncontrolled, setUncontrolled] = useState<SegmentedValue | undefined>(defaultValue)

  const fields = useMemo(
    () => resolveSegmentedFieldNames({ fieldNames, props: fieldProps }),
    [fieldNames, fieldProps],
  )
  const normalized = useMemo(
    () => normalizeSegmentedOptions(options, fields),
    [options, fields],
  )

  const sizeResolved = resolveSegmentedSize(size)
  const directionResolved = resolveSegmentedDirection({ direction, vertical, orientation })
  const shapeResolved = resolveSegmentedShape(shape)
  const variantResolved = resolveSegmentedVariant(variant)

  const model = resolveSegmentedValue(
    { value, defaultValue: uncontrolled },
    normalized,
  )

  const radioName = name || `yp-segmented-${autoId}`

  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) (ref as { current: HTMLDivElement | null }).current = node
    },
    [ref],
  )

  const updateThumb = useCallback(() => {
    const root = rootRef.current
    if (!root) {
      setShowThumb(false)
      return
    }
    const selected = root.querySelector(
      '.yp-segmented__item--selected',
    ) as HTMLElement | null
    if (!selected) {
      setShowThumb(false)
      return
    }
    setShowThumb(true)
    setThumbStyle({
      width: selected.offsetWidth,
      height: selected.offsetHeight,
      transform: `translate(${selected.offsetLeft}px, ${selected.offsetTop}px)`,
    })
  }, [])

  useIsomorphicLayoutEffect(() => {
    updateThumb()
  }, [model, normalized, directionResolved, block, size, updateThumb])

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => updateThumb())
    ro.observe(el)
    return () => ro.disconnect()
  }, [updateThumb])

  const select = (v: SegmentedValue) => {
    if (disabled) return
    const opt = normalized.find((o) => o.value === v)
    if (opt?.disabled) return
    if (value === undefined) setUncontrolled(v)
    onChange?.(v)
  }

  return (
    <div
      {...rest}
      ref={setRefs}
      className={segmentedClassName(
        {
          block,
          disabled,
          sizeResolved,
          directionResolved,
          shapeResolved,
          variantResolved,
        },
        className,
      )}
      style={style}
      role="radiogroup"
      aria-disabled={disabled || undefined}
      aria-orientation={directionResolved}
    >
      {showThumb ? (
        <div className="yp-segmented__thumb" style={thumbStyle} aria-hidden />
      ) : null}
      {normalized.map((opt, index) => {
        const selected = model === opt.value
        return (
          <label
            key={`${String(opt.value)}-${index}`}
            className={segmentedItemClassName({
              selected,
              disabled: disabled || opt.disabled,
              className: opt.className,
            })}
            title={opt.tooltip}
          >
            <input
              className="yp-segmented__input"
              type="radio"
              name={radioName}
              value={String(opt.value)}
              checked={selected}
              disabled={disabled || opt.disabled}
              onChange={() => select(opt.value)}
            />
            <span className="yp-segmented__content">
              {renderOption
                ? renderOption({
                    item: opt.raw,
                    option: opt,
                    index,
                    selected,
                  })
                : (
                  <>
                    {opt.icon ? (
                      <span className="yp-segmented__icon" aria-hidden>
                        {opt.icon}
                      </span>
                    ) : null}
                    {opt.label ? (
                      <span className="yp-segmented__label">{opt.label}</span>
                    ) : null}
                  </>
                  )}
            </span>
          </label>
        )
      })}
    </div>
  )
})
Segmented.displayName = 'YpSegmented'
export default Segmented
