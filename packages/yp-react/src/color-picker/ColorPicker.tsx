import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type ReactNode,
} from 'react'
import {
  alphaGradientCss,
  colorPickerClassName,
  colorPickerDropdownClassName,
  colorToCss,
  formatHsva,
  hueGradientCss,
  parseColorToHsva,
  pointerRatio,
  resolveColorPickerActions,
  resolveColorPickerClearable,
  resolveColorPickerFormat,
  resolveColorPickerModes,
  resolveColorPickerPlacement,
  resolveColorPickerPresets,
  resolveColorPickerShowAlpha,
  resolveColorPickerShowPreview,
  resolveColorPickerTrigger,
  resolveColorPickerValueOnClear,
  svPanelBackground,
  type ColorPickerBaseProps,
  type ColorPickerFormat,
  type ColorPickerMode,
  type HsvaColor,
} from 'yp-shared'

export interface ColorPickerProps extends ColorPickerBaseProps {
  value?: string | null
  defaultValue?: string | null
  onChange?: (value: string | null) => void
  onActiveChange?: (value: string) => void
  onChangeComplete?: (value: string) => void
  onClear?: () => void
  onOpenChange?: (open: boolean) => void
  onRecentColorsChange?: (colors: string[]) => void
  onFocus?: (e: FocusEvent<HTMLButtonElement>) => void
  onBlur?: (e: FocusEvent<HTMLButtonElement>) => void
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export interface ColorPickerRef {
  show: () => void
  hide: () => void
  focus: () => void
  blur: () => void
}

const DEFAULT_HSVA: HsvaColor = { h: 210, s: 1, v: 1, a: 1 }

export const ColorPicker = forwardRef<ColorPickerRef, ColorPickerProps>(
  function ColorPicker(props, ref) {
    const {
      value,
      defaultValue = '',
      onChange,
      onActiveChange,
      onChangeComplete,
      onClear,
      onOpenChange,
      onRecentColorsChange,
      onFocus,
      onBlur,
      className,
      style,
      children,
      disabled,
      id,
      ariaLabel,
      tabindex,
      showText,
    } = props

    const rootRef = useRef<HTMLDivElement | null>(null)
    const triggerRef = useRef<HTMLButtonElement | null>(null)
    const svRef = useRef<HTMLDivElement | null>(null)
    const hueRef = useRef<HTMLDivElement | null>(null)
    const alphaRef = useRef<HTMLDivElement | null>(null)
    const dragKind = useRef<'sv' | 'hue' | 'alpha' | null>(null)
    const hoverTimer = useRef<ReturnType<typeof setTimeout> | 0>(0)

    const [inner, setInner] = useState(defaultValue == null ? '' : String(defaultValue))
    const [uncontrolledOpen, setUncontrolledOpen] = useState(
      Boolean(props.defaultOpen ?? props.defaultShow),
    )
    const [draft, setDraft] = useState<HsvaColor>(DEFAULT_HSVA)
    const draftRef = useRef(draft)
    draftRef.current = draft
    const [activeMode, setActiveMode] = useState<ColorPickerMode>('hex')
    const activeModeRef = useRef(activeMode)
    activeModeRef.current = activeMode
    const [inputText, setInputText] = useState('')
    const [innerRecent, setInnerRecent] = useState<string[]>([])

    const currentValue = value !== undefined ? (value == null ? '' : String(value)) : inner
    const showAlpha = resolveColorPickerShowAlpha(props)
    const showClearable = resolveColorPickerClearable(props)
    const format = resolveColorPickerFormat(props)
    const modes = useMemo(() => resolveColorPickerModes(props), [
      props.modes,
      props.colorFormat,
      props.format,
    ])
    const presetGroups = useMemo(() => resolveColorPickerPresets(props), [
      props.predefine,
      props.swatches,
      props.swatchColors,
      props.presets,
    ])
    const triggerMode = resolveColorPickerTrigger(props)
    const placement = resolveColorPickerPlacement(props)
    const showPreview = resolveColorPickerShowPreview(props)
    const actionList = resolveColorPickerActions(props)
    const needConfirm = actionList.includes('confirm')

    const controlledOpen =
      props.open !== undefined ? props.open : props.show !== undefined ? props.show : undefined
    const innerOpen = controlledOpen !== undefined ? Boolean(controlledOpen) : uncontrolledOpen

    const displayCss = currentValue
      ? colorToCss(parseColorToHsva(currentValue) ?? draft)
      : ''
    const textLabel =
      !showText
        ? ''
        : typeof showText === 'function'
          ? showText(currentValue || '')
          : currentValue || ''

    const recentList =
      props.recentColors === false || props.recentColors === null
        ? []
        : Array.isArray(props.recentColors) && props.recentColors.length > 0
          ? props.recentColors
          : innerRecent

    const outputFormat = (): ColorPickerFormat => {
      if (props.modes?.length) {
        return (activeMode === 'hsb' ? 'hsv' : activeMode) as ColorPickerFormat
      }
      return format
    }

    const formatDraft = (mode?: ColorPickerMode) => {
      const fmt = mode
        ? ((mode === 'hsb' ? 'hsv' : mode) as ColorPickerFormat)
        : outputFormat()
      return formatHsva(draft, fmt, showAlpha)
    }

    const syncInputText = (nextDraft = draft, mode = activeMode) => {
      const fmt = (mode === 'hsb' ? 'hsv' : mode) as ColorPickerFormat
      setInputText(formatHsva(nextDraft, props.modes?.length ? fmt : format, showAlpha))
    }

    const setOpen = (next: boolean) => {
      if (disabled && next) return
      if (controlledOpen === undefined) setUncontrolledOpen(next)
      onOpenChange?.(next)
      if (next) {
        const hsva = parseColorToHsva(currentValue) ?? { ...DEFAULT_HSVA }
        setDraft(hsva)
        syncInputText(hsva, activeMode)
      }
    }

    useImperativeHandle(ref, () => ({
      show: () => setOpen(true),
      hide: () => setOpen(false),
      focus: () => triggerRef.current?.focus(),
      blur: () => triggerRef.current?.blur(),
    }))

    useEffect(() => {
      if (!modes.includes(activeMode)) setActiveMode(modes[0] ?? 'hex')
    }, [modes, activeMode])

    useEffect(() => {
      const onDoc = (e: MouseEvent) => {
        if (!innerOpen) return
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
          setOpen(false)
        }
      }
      document.addEventListener('mousedown', onDoc)
      return () => document.removeEventListener('mousedown', onDoc)
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [innerOpen, disabled, controlledOpen])

    const pushRecent = (nextValue: string) => {
      if (props.recentColors === false || props.recentColors === null) return
      if (Array.isArray(props.recentColors) && props.recentColors.length > 0) return
      setInnerRecent((prev) => {
        const next = [nextValue, ...prev.filter((c) => c !== nextValue)].slice(0, 8)
        onRecentColorsChange?.(next)
        return next
      })
    }

    const commit = (nextValue: string | null, complete = false) => {
      if (value === undefined) setInner(nextValue ?? '')
      onChange?.(nextValue)
      if (nextValue) {
        onActiveChange?.(nextValue)
        if (complete) onChangeComplete?.(nextValue)
        pushRecent(nextValue)
      }
    }

    const applyDraft = (next: HsvaColor, complete = false) => {
      setDraft(next)
      const fmt = outputFormat()
      const nextValue = formatHsva(next, fmt, showAlpha)
      onActiveChange?.(nextValue)
      syncInputText(next, activeMode)
      if (!needConfirm) commit(nextValue, complete)
    }

    const updateFromPointer = (
      kind: 'sv' | 'hue' | 'alpha',
      e: { clientX: number; clientY: number },
      complete = false,
    ) => {
      let next = { ...draftRef.current }
      if (kind === 'sv' && svRef.current) {
        const { x, y } = pointerRatio(svRef.current, e.clientX, e.clientY)
        next = { ...next, s: x, v: 1 - y }
      } else if (kind === 'hue' && hueRef.current) {
        const { x } = pointerRatio(hueRef.current, e.clientX, e.clientY)
        next = { ...next, h: x * 360 }
      } else if (kind === 'alpha' && alphaRef.current) {
        const { x } = pointerRatio(alphaRef.current, e.clientX, e.clientY)
        next = { ...next, a: x }
      }
      applyDraft(next, complete)
    }

    const bindDrag = (kind: 'sv' | 'hue' | 'alpha') => {
      dragKind.current = kind
      const move = (ev: MouseEvent) => {
        if (!dragKind.current) return
        updateFromPointer(dragKind.current, ev, false)
      }
      const up = () => {
        dragKind.current = null
        window.removeEventListener('mousemove', move)
        window.removeEventListener('mouseup', up)
        const d = draftRef.current
        const mode = activeModeRef.current
        const fmt = props.modes?.length
          ? ((mode === 'hsb' ? 'hsv' : mode) as ColorPickerFormat)
          : format
        const nextValue = formatHsva(d, fmt, showAlpha)
        onActiveChange?.(nextValue)
        if (!needConfirm) {
          if (value === undefined) setInner(nextValue)
          onChange?.(nextValue)
          onChangeComplete?.(nextValue)
          pushRecent(nextValue)
        }
      }
      window.addEventListener('mousemove', move)
      window.addEventListener('mouseup', up)
    }

    const dropdownStyle: CSSProperties = {}
    if (placement.startsWith('top')) {
      dropdownStyle.bottom = 'calc(100% + 6px)'
      dropdownStyle.top = 'auto'
    } else {
      dropdownStyle.top = 'calc(100% + 6px)'
      dropdownStyle.bottom = 'auto'
    }
    if (placement.endsWith('Right')) {
      dropdownStyle.right = 0
      dropdownStyle.left = 'auto'
    } else {
      dropdownStyle.left = 0
      dropdownStyle.right = 'auto'
    }

    return (
      <div
        ref={rootRef}
        id={id}
        className={colorPickerClassName(
          { ...props, disabled, open: innerOpen },
          className,
        )}
        style={style}
        onMouseEnter={() => {
          if (disabled || triggerMode !== 'hover') return
          clearTimeout(hoverTimer.current)
          setOpen(true)
        }}
        onMouseLeave={() => {
          if (triggerMode !== 'hover') return
          hoverTimer.current = setTimeout(() => setOpen(false), 160)
        }}
      >
        <button
          ref={triggerRef}
          type="button"
          className="yp-color-picker__trigger"
          disabled={disabled}
          tabIndex={tabindex != null ? Number(tabindex) : 0}
          aria-label={ariaLabel || '颜色选择'}
          aria-expanded={innerOpen}
          onClick={() => {
            if (disabled || triggerMode !== 'click') return
            setOpen(!innerOpen)
          }}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          {children ?? (
            <>
              <span
                className={
                  displayCss
                    ? 'yp-color-picker__swatch'
                    : 'yp-color-picker__swatch yp-color-picker__swatch--empty'
                }
              >
                {displayCss ? (
                  <span
                    className="yp-color-picker__swatch-inner"
                    style={{ background: displayCss }}
                  />
                ) : null}
              </span>
              {textLabel ? <span className="yp-color-picker__text">{textLabel}</span> : null}
              {showClearable && currentValue ? (
                <span
                  role="button"
                  className="yp-color-picker__clear"
                  aria-label="清空"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.stopPropagation()
                    const empty = resolveColorPickerValueOnClear(props)
                    commit(empty)
                    onClear?.()
                    if (!actionList.includes('confirm')) setOpen(false)
                  }}
                >
                  ×
                </span>
              ) : null}
            </>
          )}
        </button>

        {innerOpen ? (
          <div
            className={colorPickerDropdownClassName(props)}
            style={dropdownStyle}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div
              ref={svRef}
              className="yp-color-picker__sv"
              style={{ backgroundColor: svPanelBackground(draft.h) }}
              onMouseDown={(e) => {
                updateFromPointer('sv', e, false)
                bindDrag('sv')
              }}
            >
              <div className="yp-color-picker__sv-white" />
              <div className="yp-color-picker__sv-black" />
              <div
                className="yp-color-picker__sv-thumb"
                style={{ left: `${draft.s * 100}%`, top: `${(1 - draft.v) * 100}%` }}
              />
            </div>

            <div className="yp-color-picker__sliders">
              {showPreview ? (
                <div
                  className="yp-color-picker__preview"
                  style={{ background: colorToCss(draft) }}
                />
              ) : null}
              <div className="yp-color-picker__slider-col">
                <div
                  ref={hueRef}
                  className="yp-color-picker__hue"
                  style={{ background: hueGradientCss() }}
                  onMouseDown={(e) => {
                    updateFromPointer('hue', e, false)
                    bindDrag('hue')
                  }}
                >
                  <div
                    className="yp-color-picker__slider-thumb"
                    style={{ left: `${(draft.h / 360) * 100}%` }}
                  />
                </div>
                {showAlpha ? (
                  <div
                    ref={alphaRef}
                    className="yp-color-picker__alpha"
                    onMouseDown={(e) => {
                      updateFromPointer('alpha', e, false)
                      bindDrag('alpha')
                    }}
                  >
                    <div
                      className="yp-color-picker__alpha-inner"
                      style={{ background: alphaGradientCss(draft) }}
                    />
                    <div
                      className="yp-color-picker__slider-thumb"
                      style={{ left: `${draft.a * 100}%` }}
                    />
                  </div>
                ) : null}
              </div>
            </div>

            <div className="yp-color-picker__input-row">
              {modes.length > 1 ? (
                <select
                  className="yp-color-picker__mode"
                  value={activeMode}
                  onChange={(e) => {
                    const mode = e.target.value as ColorPickerMode
                    setActiveMode(mode)
                    syncInputText(draft, mode)
                  }}
                >
                  {modes.map((m) => (
                    <option key={m} value={m}>
                      {m.toUpperCase()}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="yp-color-picker__mode-label">
                  {activeMode.toUpperCase()}
                </span>
              )}
              <input
                className="yp-color-picker__input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onBlur={() => {
                  const hsva = parseColorToHsva(inputText)
                  if (!hsva) {
                    syncInputText()
                    return
                  }
                  applyDraft(hsva, true)
                }}
                onKeyDown={(e) => {
                  if (e.key !== 'Enter') return
                  const hsva = parseColorToHsva(inputText)
                  if (!hsva) {
                    syncInputText()
                    return
                  }
                  applyDraft(hsva, true)
                }}
              />
            </div>

            {presetGroups.length ? (
              <div className="yp-color-picker__presets">
                {presetGroups.map((group, gi) => (
                  <div key={gi} className="yp-color-picker__preset-group">
                    {group.label ? (
                      <div className="yp-color-picker__preset-label">{group.label}</div>
                    ) : null}
                    <div className="yp-color-picker__preset-list">
                      {group.colors.map((c, ci) => (
                        <button
                          key={`${c}-${ci}`}
                          type="button"
                          className="yp-color-picker__preset"
                          title={c}
                          style={{ background: c }}
                          onClick={() => {
                            const hsva = parseColorToHsva(c)
                            if (!hsva) return
                            applyDraft(hsva, true)
                            if (!needConfirm) setOpen(false)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {recentList.length ? (
              <div className="yp-color-picker__presets">
                <div className="yp-color-picker__preset-label">最近使用</div>
                <div className="yp-color-picker__preset-list">
                  {recentList.map((c, ci) => (
                    <button
                      key={`r-${c}-${ci}`}
                      type="button"
                      className="yp-color-picker__preset"
                      title={c}
                      style={{ background: c }}
                      onClick={() => {
                        const hsva = parseColorToHsva(c)
                        if (!hsva) return
                        applyDraft(hsva, true)
                        if (!needConfirm) setOpen(false)
                      }}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {actionList.length ? (
              <div className="yp-color-picker__footer">
                {actionList.includes('clear') ? (
                  <button
                    type="button"
                    className="yp-color-picker__btn"
                    onClick={() => {
                      const empty = resolveColorPickerValueOnClear(props)
                      commit(empty)
                      onClear?.()
                    }}
                  >
                    清空
                  </button>
                ) : null}
                {actionList.includes('confirm') ? (
                  <button
                    type="button"
                    className="yp-color-picker__btn yp-color-picker__btn--primary"
                    onClick={() => {
                      commit(formatDraft(), true)
                      setOpen(false)
                    }}
                  >
                    确定
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    )
  },
)

ColorPicker.displayName = 'YpColorPicker'
export default ColorPicker
