import {
  Fragment,
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type ReactNode,
} from 'react'
import {
  applyTransferPanelMove,
  filterTransferItems,
  getTransferCheckableKeys,
  normalizeTransferItems,
  normalizeTransferTargets,
  partitionTransferPanels,
  resolveTransferButtonTexts,
  resolveTransferData,
  resolveTransferEmptyText,
  resolveTransferFilterFn,
  resolveTransferFilterPlaceholder,
  resolveTransferFilterablePanels,
  resolveTransferOneWay,
  resolveTransferPanelCount,
  resolveTransferShowSelectAll,
  resolveTransferTargetOrder,
  resolveTransferTitles,
  toTransferEmittedValue,
  transferClassName,
  type TransferBaseProps,
  type TransferDirection,
  type TransferKey,
  type TransferValue,
} from 'yp-shared'
import { Checkbox } from '../checkbox'

export interface TransferProps extends TransferBaseProps {
  value?: TransferValue
  targetKeys?: TransferValue
  defaultValue?: TransferValue
  defaultTargetKeys?: TransferValue
  onChange?: (
    keys: TransferValue,
    direction?: TransferDirection,
    moveKeys?: TransferKey[],
    fromPanel?: number,
  ) => void
  onSelectChange?: (
    sourceSelectedKeys: TransferKey[] | TransferKey[][],
    targetSelectedKeys?: TransferKey[],
  ) => void
  onSearch?: (direction: TransferDirection | number, query: string) => void
  className?: string
  children?: ReactNode
}

function emptyMatrix(count: number): TransferKey[][] {
  return Array.from({ length: count }, () => [])
}

function emptyQueries(count: number): string[] {
  return Array.from({ length: count }, () => '')
}

export const Transfer = forwardRef<HTMLDivElement, TransferProps>(function Transfer(props, ref) {
  const {
    disabled,
    value,
    targetKeys,
    defaultValue = [],
    defaultTargetKeys,
    onChange,
    onSelectChange,
    onSearch,
    className,
  } = props

  const panelCount = resolveTransferPanelCount(props)
  const titles = resolveTransferTitles(props)
  const [rightBtnText, leftBtnText] = resolveTransferButtonTexts(props)
  const isOneWay = resolveTransferOneWay(props)
  const showSelectAll = resolveTransferShowSelectAll(props)
  const targetOrder = resolveTransferTargetOrder(props)
  const filterableByPanel = resolveTransferFilterablePanels(props, panelCount)
  const filterPlaceholder = resolveTransferFilterPlaceholder(props)
  const filterFn = resolveTransferFilterFn(props)

  const [inner, setInner] = useState<TransferValue>(defaultTargetKeys ?? defaultValue)
  const [checkedByPanel, setCheckedByPanel] = useState<TransferKey[][]>(() =>
    emptyMatrix(panelCount),
  )
  const [queries, setQueries] = useState<string[]>(() => emptyQueries(panelCount))

  const rawValue = value ?? targetKeys ?? inner
  const currentTargets = useMemo(
    () => normalizeTransferTargets(rawValue, panelCount),
    [rawValue, panelCount],
  )

  const allItems = useMemo(
    () =>
      normalizeTransferItems(resolveTransferData(props), {
        fieldNames: props.fieldNames,
        props: props.props,
        keys: props.keys,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- data aliases
    [props.data, props.dataSource, props.options, props.fieldNames, props.props, props.keys],
  )
  const dataOrder = useMemo(() => allItems.map((i) => i.key), [allItems])
  const panels = useMemo(
    () => partitionTransferPanels(allItems, currentTargets),
    [allItems, currentTargets],
  )
  const filteredPanels = useMemo(
    () =>
      panels.map((items, i) => filterTransferItems(items, queries[i] ?? '', filterFn)),
    [panels, queries, filterFn],
  )

  useEffect(() => {
    setCheckedByPanel((prev) => {
      const next = emptyMatrix(panelCount)
      for (let i = 0; i < panelCount; i += 1) next[i] = prev[i] ?? []
      return next
    })
    setQueries((prev) => {
      const next = emptyQueries(panelCount)
      for (let i = 0; i < panelCount; i += 1) next[i] = prev[i] ?? ''
      return next
    })
  }, [panelCount])

  useEffect(() => {
    const ownership = new Map<TransferKey, number>()
    panels.forEach((items, idx) => {
      for (const item of items) ownership.set(item.key, idx)
    })
    setCheckedByPanel((prev) =>
      prev.map((keys, idx) => keys.filter((k) => ownership.get(k) === idx)),
    )
  }, [panels])

  const commit = (
    nextTargets: TransferKey[][],
    direction: TransferDirection,
    moveKeys: TransferKey[],
    fromPanel: number,
  ) => {
    const emitted = toTransferEmittedValue(nextTargets, panelCount)
    if (value === undefined && targetKeys === undefined) setInner(emitted)
    if (panelCount > 2) onChange?.(emitted, direction, moveKeys, fromPanel)
    else onChange?.(emitted, direction, moveKeys)
  }

  const emitSelect = (selected: TransferKey[][]) => {
    if (panelCount > 2) onSelectChange?.(selected)
    else onSelectChange?.(selected[0] ?? [], selected[1] ?? [])
  }

  const toggleKey = (list: TransferKey[], key: TransferKey, checked: boolean): TransferKey[] =>
    checked ? [...list, key] : list.filter((k) => k !== key)

  const toggleAll = (
    current: TransferKey[],
    checkable: TransferKey[],
    checked: boolean,
  ): TransferKey[] => {
    const set = new Set(current)
    for (const k of checkable) {
      if (checked) set.add(k)
      else set.delete(k)
    }
    return [...set]
  }

  const moveBetween = (fromPanel: number, toPanel: number) => {
    if (disabled) return
    if (isOneWay && toPanel < fromPanel) return
    const panelItems = panels[fromPanel] ?? []
    const selected = checkedByPanel[fromPanel] ?? []
    const moveKeys = selected.filter((k) => panelItems.some((i) => i.key === k && !i.disabled))
    if (!moveKeys.length) return

    const nextTargets = applyTransferPanelMove({
      targets: currentTargets,
      fromPanel,
      toPanel,
      moveKeys,
      order: targetOrder,
      dataOrder,
    })
    const nextChecked = checkedByPanel.map((keys, i) => (i === fromPanel ? [] : keys))
    setCheckedByPanel(nextChecked)
    const direction: TransferDirection = toPanel > fromPanel ? 'right' : 'left'
    commit(nextTargets, direction, moveKeys, fromPanel)
    emitSelect(nextChecked)
  }

  return (
    <div
      ref={ref}
      className={[
        transferClassName({ ...props, disabled, oneWay: isOneWay, panelCount }),
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {panels.map((panelItems, panelIndex) => {
        const filtered = filteredPanels[panelIndex] ?? []
        const checked = checkedByPanel[panelIndex] ?? []
        const checkable = getTransferCheckableKeys(filtered)
        const allChecked =
          checkable.length > 0 && checkable.every((k) => checked.includes(k))
        const indeterminate =
          checked.some((k) => checkable.includes(k)) && !allChecked

        return (
          <Fragment key={`transfer-group-${panelIndex}`}>
            <div className="yp-transfer__panel">
              <div className="yp-transfer__header">
                {showSelectAll ? (
                  <Checkbox
                    className="yp-transfer__check-all"
                    checked={allChecked}
                    indeterminate={indeterminate}
                    disabled={disabled || !checkable.length}
                    onChange={(isChecked) => {
                      const nextKeys = toggleAll(checked, checkable, isChecked)
                      const next = checkedByPanel.map((keys, i) =>
                        i === panelIndex ? nextKeys : keys,
                      )
                      setCheckedByPanel(next)
                      emitSelect(next)
                    }}
                  />
                ) : null}
                <span className="yp-transfer__title">
                  {titles[panelIndex] ?? `列表${panelIndex + 1}`}
                </span>
                <span className="yp-transfer__count">
                  {checked.length}/{panelItems.length}
                </span>
              </div>
              {filterableByPanel[panelIndex] ? (
                <div className="yp-transfer__search">
                  <input
                    type="text"
                    className="yp-transfer__search-input"
                    value={queries[panelIndex] ?? ''}
                    placeholder={filterPlaceholder}
                    disabled={disabled}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      const q = e.target.value
                      setQueries((prev) => prev.map((v, i) => (i === panelIndex ? q : v)))
                      if (panelCount > 2) onSearch?.(panelIndex, q)
                      else onSearch?.(panelIndex === 0 ? 'left' : 'right', q)
                    }}
                  />
                </div>
              ) : null}
              <div className="yp-transfer__body">
                {filtered.length ? (
                  filtered.map((item) => (
                    <div
                      key={String(item.key)}
                      className={`yp-transfer__item${
                        item.disabled || disabled ? ' yp-transfer__item--disabled' : ''
                      }`}
                    >
                      <Checkbox
                        checked={checked.includes(item.key)}
                        disabled={disabled || item.disabled}
                        onChange={(isChecked) => {
                          const nextKeys = toggleKey(checked, item.key, isChecked)
                          const next = checkedByPanel.map((keys, i) =>
                            i === panelIndex ? nextKeys : keys,
                          )
                          setCheckedByPanel(next)
                          emitSelect(next)
                        }}
                      >
                        {item.title}
                      </Checkbox>
                    </div>
                  ))
                ) : (
                  <div className="yp-transfer__empty">
                    {resolveTransferEmptyText(props, panelIndex)}
                  </div>
                )}
              </div>
            </div>

            {panelIndex < panelCount - 1 ? (
              <div className="yp-transfer__operations">
                <button
                  type="button"
                  className="yp-transfer__btn"
                  disabled={disabled || !checked.length}
                  onClick={() => moveBetween(panelIndex, panelIndex + 1)}
                >
                  {rightBtnText}
                </button>
                {!isOneWay ? (
                  <button
                    type="button"
                    className="yp-transfer__btn"
                    disabled={disabled || !(checkedByPanel[panelIndex + 1] ?? []).length}
                    onClick={() => moveBetween(panelIndex + 1, panelIndex)}
                  >
                    {leftBtnText}
                  </button>
                ) : null}
              </div>
            ) : null}
          </Fragment>
        )
      })}
    </div>
  )
})

Transfer.displayName = 'YpTransfer'
