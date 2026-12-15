import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  canCollapseToggleByArea,
  collapseClassName,
  collapsePanelClassName,
  formatCollapseEmitValue,
  normalizeCollapseActiveKeys,
  resolveCollapseAccordion,
  resolveCollapseBorderless,
  resolveCollapseControlledValue,
  resolveCollapseDefaultValue,
  resolveCollapseDestroyRoot,
  resolveCollapseIconPlacement,
  resolveCollapsePanelDestroy,
  resolveCollapsePanelExtra,
  resolveCollapsePanelHeader,
  resolveCollapsePanelKey,
  resolveCollapsePanels,
  resolveCollapseTriggerAreas,
  runCollapseBeforeCollapse,
  shouldShowCollapseExpandIcon,
  toggleCollapseKey,
  type CollapseBaseProps,
  type CollapseCollapsible,
  type CollapseDisplayDirective,
  type CollapseIconSide,
  type CollapsePanelBase,
  type CollapseTriggerArea,
} from 'yp-shared'

export interface CollapseProps
  extends CollapseBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  children?: ReactNode
  expandIconNode?: ReactNode | ((active: boolean) => ReactNode)
  onChange?: (key: string | string[]) => void
  onActiveKeyChange?: (key: string | string[]) => void
  onItemHeaderClick?: (payload: {
    name: string
    expanded: boolean
    e: MouseEvent | KeyboardEvent
  }) => void
}

type CollapseCtxValue = {
  keys: string[]
  toggle: (
    key: string,
    e?: MouseEvent | KeyboardEvent,
  ) => void | Promise<void>
  disabled?: boolean
  expandIcon: boolean
  expandIconNode?: ReactNode | ((active: boolean) => ReactNode)
  expandIconPlacement: CollapseIconSide
  triggerAreas: CollapseTriggerArea[]
  collapsible?: CollapseCollapsible
  destroyInactivePanel?: boolean
  displayDirective?: CollapseDisplayDirective
}

const CollapseCtx = createContext<CollapseCtxValue>({
  keys: [],
  toggle: () => {},
  expandIcon: true,
  expandIconPlacement: 'left',
  triggerAreas: ['main', 'arrow'],
})

function PanelHeader({
  active,
  disabled,
  header,
  extra,
  showIcon,
  iconPlacement,
  onToggle,
  onIconToggle,
  onExtraToggle,
}: {
  active: boolean
  disabled?: boolean
  header: ReactNode
  extra?: ReactNode
  showIcon: boolean
  iconPlacement: CollapseIconSide
  expandIconNode?: ReactNode | ((active: boolean) => ReactNode)
  onToggle: (e: MouseEvent | KeyboardEvent) => void
  onIconToggle: (e: MouseEvent) => void
  onExtraToggle?: (e: MouseEvent) => void
}) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onToggle(e)
    }
  }

  const arrow = showIcon ? (
    <span
      className={
        active
          ? 'yp-collapse__arrow yp-collapse__arrow--active'
          : 'yp-collapse__arrow'
      }
      aria-hidden="true"
      onClick={(e) => {
        e.stopPropagation()
        onIconToggle(e)
      }}
    />
  ) : null

  return (
    <div
      className="yp-collapse__header"
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-expanded={active}
      aria-disabled={disabled || undefined}
      onClick={onToggle}
      onKeyDown={onKeyDown}
    >
      {iconPlacement === 'left' ? arrow : null}
      <span className="yp-collapse__title">{header}</span>
      {extra ? (
        <span
          className="yp-collapse__extra"
          onClick={(e) => {
            e.stopPropagation()
            onExtraToggle?.(e)
          }}
        >
          {extra}
        </span>
      ) : null}
      {iconPlacement === 'right' ? arrow : null}
    </div>
  )
}

function CollapsePanelItem({
  panel,
  index,
  active,
  ctx,
  opened,
}: {
  panel: CollapsePanelBase
  index: number
  active: boolean
  ctx: CollapseCtxValue
  opened: boolean
}) {
  const key = resolveCollapsePanelKey(panel, index)
  const disabled =
    Boolean(ctx.disabled || panel.disabled) ||
    panel.collapsible === 'disabled' ||
    ctx.collapsible === 'disabled'
  const showIcon = shouldShowCollapseExpandIcon(
    panel,
    ctx.expandIcon,
  )
  const header = resolveCollapsePanelHeader(panel)
  const extra = resolveCollapsePanelExtra(panel)
  const destroy = resolveCollapsePanelDestroy(
    panel,
    ctx.destroyInactivePanel || ctx.displayDirective === 'if',
  )
  const mounted = panel.forceRender || (destroy ? active : active || opened)

  const toggleBy = (area: CollapseTriggerArea) => {
    return (e: MouseEvent | KeyboardEvent) => {
      if (disabled) return
      if (!canCollapseToggleByArea(area, ctx.triggerAreas, panel.collapsible ?? ctx.collapsible)) {
        return
      }
      void ctx.toggle(key, e)
    }
  }

  return (
    <div className={collapsePanelClassName(active, disabled)}>
      <PanelHeader
        active={active}
        disabled={disabled}
        header={header}
        extra={extra || undefined}
        showIcon={showIcon}
        iconPlacement={ctx.expandIconPlacement}
        expandIconNode={ctx.expandIconNode}
        onToggle={toggleBy('main')}
        onIconToggle={toggleBy('arrow')}
        onExtraToggle={toggleBy('extra')}
      />
      {mounted ? (
        <div
          className="yp-collapse__body"
          hidden={!active}
          style={{ display: active ? undefined : 'none' }}
        >
          <div className="yp-collapse__content">{panel.content}</div>
        </div>
      ) : null}
    </div>
  )
}

export const Collapse = forwardRef<HTMLDivElement, CollapseProps>(
  function Collapse(props, ref) {
    const {
      accordion,
      expandMutex,
      activeKey,
      modelValue,
      value,
      expandedNames,
      defaultActiveKey,
      defaultValue,
      defaultExpandedNames,
      defaultExpandAll,
      panels,
      items,
      bordered,
      borderless,
      ghost,
      expandIcon = true,
      expandIconNode,
      expandIconPlacement,
      expandIconPosition,
      arrowPlacement,
      expandOnRowClick = true,
      triggerAreas,
      collapsible,
      disabled,
      size = 'medium',
      destroyInactivePanel,
      destroyOnHidden,
      displayDirective = 'show',
      beforeCollapse,
      className,
      style,
      children,
      onChange,
      onActiveKeyChange,
      onItemHeaderClick,
      ...rest
    } = props

    const resolvedPanels = resolveCollapsePanels({ panels, items })
    const accordionResolved = resolveCollapseAccordion({
      accordion,
      expandMutex,
    })
    const borderlessResolved = resolveCollapseBorderless({
      borderless,
      bordered,
      ghost,
    })
    const iconPlacement = resolveCollapseIconPlacement({
      expandIconPlacement,
      expandIconPosition,
      arrowPlacement,
    })
    const rootDestroy = resolveCollapseDestroyRoot({
      destroyInactivePanel,
      destroyOnHidden,
      displayDirective,
    })
    const areas = resolveCollapseTriggerAreas({
      triggerAreas,
      expandOnRowClick,
      collapsible,
    })

    const controlled = resolveCollapseControlledValue({
      modelValue,
      activeKey,
      value,
      expandedNames,
    })

    const [uncontrolled, setUncontrolled] = useState(() =>
      normalizeCollapseActiveKeys(
        controlled ??
          resolveCollapseDefaultValue(
            {
              defaultActiveKey,
              defaultValue,
              defaultExpandedNames,
              defaultExpandAll,
            },
            resolvedPanels,
          ),
        accordionResolved,
      ),
    )

    const openedRef = useRef<Record<string, boolean>>({})

    const keys =
      controlled != null
        ? normalizeCollapseActiveKeys(controlled, accordionResolved)
        : uncontrolled

    keys.forEach((k) => {
      openedRef.current[k] = true
    })

    const emitChange = (next: string[]) => {
      if (controlled == null) setUncontrolled(next)
      next.forEach((k) => {
        openedRef.current[k] = true
      })
      const out = formatCollapseEmitValue(next, accordionResolved)
      onChange?.(out)
      onActiveKeyChange?.(out)
    }

    const toggle = async (
      key: string,
      e?: MouseEvent | KeyboardEvent,
    ) => {
      const nextActive = !keys.includes(key)
      const ok = await runCollapseBeforeCollapse(beforeCollapse, key)
      if (!ok) return
      if (e) {
        onItemHeaderClick?.({ name: key, expanded: nextActive, e })
      }
      emitChange(toggleCollapseKey(keys, key, accordionResolved))
    }

    const ctx = useMemo<CollapseCtxValue>(
      () => ({
        keys,
        toggle,
        disabled,
        expandIcon: expandIcon !== false,
        expandIconNode,
        expandIconPlacement: iconPlacement,
        triggerAreas: areas,
        collapsible,
        destroyInactivePanel: rootDestroy,
        displayDirective,
      }),
      [
        keys,
        disabled,
        expandIcon,
        expandIconNode,
        iconPlacement,
        areas,
        collapsible,
        rootDestroy,
        displayDirective,
        accordionResolved,
        beforeCollapse,
      ],
    )

    return (
      <CollapseCtx.Provider value={ctx}>
        <div
          {...rest}
          ref={ref}
          className={collapseClassName(
            {
              borderless: borderlessResolved,
              ghost,
              size,
              iconPlacement,
              expandIcon: expandIcon !== false,
            },
            className,
          )}
          style={style}
        >
          {resolvedPanels.length
            ? resolvedPanels.map((panel, index) => {
                const key = resolveCollapsePanelKey(panel, index)
                return (
                  <CollapsePanelItem
                    key={key}
                    panel={panel}
                    index={index}
                    active={keys.includes(key)}
                    ctx={ctx}
                    opened={Boolean(openedRef.current[key])}
                  />
                )
              })
            : children}
        </div>
      </CollapseCtx.Provider>
    )
  },
)

export interface CollapsePanelProps {
  panelKey?: string | number
  name?: string | number
  value?: string | number
  header?: ReactNode
  title?: string
  label?: string
  extra?: ReactNode
  headerRightContent?: string
  disabled?: boolean
  showArrow?: boolean
  expandIcon?: boolean
  expandIconNode?: ReactNode | ((active: boolean) => ReactNode)
  forceRender?: boolean
  destroyOnCollapse?: boolean
  displayDirective?: CollapseDisplayDirective
  collapsible?: CollapseCollapsible
  children?: ReactNode
}

export function CollapsePanel({
  panelKey,
  name,
  value,
  header,
  title,
  label,
  extra,
  headerRightContent,
  disabled,
  showArrow,
  expandIcon,
  expandIconNode,
  forceRender,
  destroyOnCollapse,
  displayDirective,
  collapsible,
  children,
}: CollapsePanelProps) {
  const ctx = useContext(CollapseCtx)
  const key = String(panelKey ?? name ?? value ?? '')
  const active = ctx.keys.includes(key)
  const [opened, setOpened] = useState(active)
  useEffect(() => {
    if (active) setOpened(true)
  }, [active])

  const panelDisabled =
    Boolean(ctx.disabled || disabled) ||
    collapsible === 'disabled' ||
    ctx.collapsible === 'disabled'
  const showIcon = shouldShowCollapseExpandIcon(
    { showArrow, expandIcon },
    ctx.expandIcon,
  )
  const resolvedHeader =
    header ??
    resolveCollapsePanelHeader({ title, label, header: undefined })
  const resolvedExtra =
    extra ??
    resolveCollapsePanelExtra({
      extra: undefined,
      headerRightContent,
    })
  const destroy = resolveCollapsePanelDestroy(
    { destroyOnCollapse, displayDirective },
    ctx.destroyInactivePanel || ctx.displayDirective === 'if',
  )
  const mounted = forceRender || (destroy ? active : active || opened)

  const toggleBy = (area: CollapseTriggerArea) => {
    return (e: MouseEvent | KeyboardEvent) => {
      if (panelDisabled) return
      if (
        !canCollapseToggleByArea(
          area,
          ctx.triggerAreas,
          collapsible ?? ctx.collapsible,
        )
      ) {
        return
      }
      void ctx.toggle(key, e)
    }
  }

  return (
    <div className={collapsePanelClassName(active, panelDisabled)}>
      <PanelHeader
        active={active}
        disabled={panelDisabled}
        header={resolvedHeader}
        extra={resolvedExtra || undefined}
        showIcon={showIcon}
        iconPlacement={ctx.expandIconPlacement}
        expandIconNode={expandIconNode ?? ctx.expandIconNode}
        onToggle={toggleBy('main')}
        onIconToggle={toggleBy('arrow')}
        onExtraToggle={toggleBy('extra')}
      />
      {mounted ? (
        <div
          className="yp-collapse__body"
          hidden={!active}
          style={{ display: active ? undefined : 'none' }}
        >
          <div className="yp-collapse__content">{children}</div>
        </div>
      ) : null}
    </div>
  )
}

Collapse.displayName = 'YpCollapse'
CollapsePanel.displayName = 'YpCollapsePanel'

export default Collapse
