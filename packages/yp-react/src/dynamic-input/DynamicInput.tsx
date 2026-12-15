import {
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import {
  canDynamicAdd,
  canDynamicRemove,
  createDynamicDefaultItem,
  dynamicInputClassName,
  moveDynamicItem,
  normalizeDynamicList,
  normalizeSize,
  resolveDynamicClearable,
  resolveDynamicCreateText,
  resolveDynamicPreset,
  type DynamicInputBaseProps,
  type DynamicInputPairItem,
  type DynamicInputValueItem,
} from 'yp-shared'
import { Input } from '../input'

export interface DynamicInputProps extends DynamicInputBaseProps {
  value?: DynamicInputValueItem[]
  defaultValue?: DynamicInputValueItem[]
  onChange?: (value: DynamicInputValueItem[]) => void
  onCreate?: (index: number) => DynamicInputValueItem | void
  onRemove?: (index: number) => void
  className?: string
  itemClassName?: string
  itemStyle?: CSSProperties
  createButton?: ReactNode
  /** 自定义行内容；不传则按 preset 渲染 */
  renderItem?: (
    item: DynamicInputValueItem,
    index: number,
    helpers: {
      update: (value: DynamicInputValueItem) => void
      remove: () => void
      move: (dir: number) => void
    },
  ) => ReactNode
  renderAction?: (
    item: DynamicInputValueItem,
    index: number,
    helpers: {
      remove: () => void
      move: (dir: number) => void
    },
  ) => ReactNode
}

function isPair(item: DynamicInputValueItem): item is DynamicInputPairItem {
  return Boolean(item && typeof item === 'object')
}

export function DynamicInput(props: DynamicInputProps) {
  const {
    disabled,
    min = 0,
    max,
    placeholder = '请输入',
    keyPlaceholder = '键',
    valuePlaceholder = '值',
    keyField,
    showSortButton = false,
    size,
    status,
    block = false,
    value,
    defaultValue = [],
    onChange,
    onCreate,
    onRemove,
    className,
    itemClassName,
    itemStyle,
    createButton,
    renderItem,
    renderAction,
  } = props

  const preset = resolveDynamicPreset(props)
  const clearable = resolveDynamicClearable(props)
  const createText = resolveDynamicCreateText(props)
  const inputSize = normalizeSize(size)

  const [inner, setInner] = useState<DynamicInputValueItem[]>(() =>
    normalizeDynamicList(value ?? defaultValue, preset),
  )

  useEffect(() => {
    if (value !== undefined) setInner(normalizeDynamicList(value, preset))
  }, [value, preset])

  const list = value !== undefined ? normalizeDynamicList(value, preset) : inner

  const commit = (next: DynamicInputValueItem[]) => {
    if (value === undefined) setInner(next)
    onChange?.(next)
  }

  const canAdd = canDynamicAdd(list.length, { disabled, max })
  const canRemove = canDynamicRemove(list.length, { disabled, min })

  const add = () => {
    if (!canAdd) return
    const index = list.length
    const created = onCreate?.(index)
    const item =
      created !== undefined && created !== null
        ? created
        : createDynamicDefaultItem(preset)
    commit([...list, item])
  }

  const remove = (index: number) => {
    if (!canRemove) return
    onRemove?.(index)
    commit(list.filter((_, i) => i !== index))
  }

  const move = (index: number, dir: number) => {
    if (disabled) return
    commit(moveDynamicItem(list, index, index + dir))
  }

  const updateAt = (index: number, nextItem: DynamicInputValueItem) => {
    const next = [...list]
    next[index] = nextItem
    commit(next)
  }

  const updatePair = (index: number, field: 'key' | 'value', text: string) => {
    const cur = list[index]
    const base: DynamicInputPairItem = isPair(cur)
      ? { key: String(cur.key ?? ''), value: String(cur.value ?? '') }
      : { key: '', value: '' }
    base[field] = text
    updateAt(index, base)
  }

  const rowKey = (item: DynamicInputValueItem, index: number) => {
    if (keyField && item && typeof item === 'object') {
      const k = (item as unknown as Record<string, unknown>)[keyField]
      if (k != null && k !== '') return String(k)
    }
    return index
  }

  return (
    <div
      className={dynamicInputClassName(
        { disabled, min, max, preset, showSortButton, size, block },
        className,
      )}
    >
      {list.map((item, index) => {
        const helpers = {
          update: (v: DynamicInputValueItem) => updateAt(index, v),
          remove: () => remove(index),
          move: (dir: number) => move(index, dir),
        }
        return (
          <div
            key={rowKey(item, index)}
            className={['yp-dynamic-input__row', itemClassName].filter(Boolean).join(' ')}
            style={itemStyle}
          >
            <div className="yp-dynamic-input__content">
              {renderItem ? (
                renderItem(item, index, helpers)
              ) : preset === 'pair' ? (
                <>
                  <Input
                    className="yp-dynamic-input__key"
                    size={inputSize}
                    placeholder={keyPlaceholder}
                    disabled={disabled}
                    clearable={clearable}
                    status={status}
                    value={isPair(item) ? String(item.key ?? '') : ''}
                    onChange={(v) => updatePair(index, 'key', v)}
                  />
                  <Input
                    className="yp-dynamic-input__value"
                    size={inputSize}
                    placeholder={valuePlaceholder || placeholder}
                    disabled={disabled}
                    clearable={clearable}
                    status={status}
                    value={isPair(item) ? String(item.value ?? '') : String(item ?? '')}
                    onChange={(v) => updatePair(index, 'value', v)}
                  />
                </>
              ) : (
                <Input
                  size={inputSize}
                  placeholder={placeholder}
                  disabled={disabled}
                  clearable={clearable}
                  status={status}
                  value={String(item ?? '')}
                  onChange={(v) => updateAt(index, v)}
                />
              )}
            </div>
            {!disabled ? (
              <div className="yp-dynamic-input__actions">
                {renderAction ? (
                  renderAction(item, index, helpers)
                ) : (
                  <>
                    {showSortButton ? (
                      <>
                        <button
                          type="button"
                          className="yp-dynamic-input__sort"
                          disabled={index === 0}
                          aria-label="上移"
                          onClick={() => move(index, -1)}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="yp-dynamic-input__sort"
                          disabled={index >= list.length - 1}
                          aria-label="下移"
                          onClick={() => move(index, 1)}
                        >
                          ↓
                        </button>
                      </>
                    ) : null}
                    {canRemove ? (
                      <button
                        type="button"
                        className="yp-dynamic-input__remove"
                        aria-label="删除"
                        onClick={() => remove(index)}
                      >
                        ×
                      </button>
                    ) : null}
                  </>
                )}
              </div>
            ) : null}
          </div>
        )
      })}
      {canAdd ? (
        <button
          type="button"
          className="yp-btn yp-btn--default yp-btn--outline yp-dynamic-input__add"
          disabled={disabled}
          onClick={add}
        >
          {createButton ?? `+ ${createText}`}
        </button>
      ) : null}
    </div>
  )
}

DynamicInput.displayName = 'YpDynamicInput'
export default DynamicInput
