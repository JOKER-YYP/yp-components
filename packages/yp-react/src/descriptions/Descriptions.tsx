import {
  Children,
  Fragment,
  forwardRef,
  isValidElement,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  buildDescriptionsRows,
  descriptionsClassName,
  mergeDescriptionsStyles,
  resolveDescriptionsColon,
  resolveDescriptionsColumn,
  resolveDescriptionsEmptyPlaceholder,
  resolveDescriptionsItemLayout,
  resolveDescriptionsLayout,
  type DescriptionItemBase,
  type DescriptionsBaseProps,
  type DescriptionsLabelAlign,
  type DescriptionsResolvedItem,
} from 'yp-shared'

export interface DescriptionsItemProps {
  label?: ReactNode
  value?: ReactNode
  content?: ReactNode
  span?: number
  rowspan?: number
  labelAlign?: DescriptionsLabelAlign
  align?: DescriptionsLabelAlign
  labelClassName?: string
  contentClassName?: string
  labelStyle?: CSSProperties
  contentStyle?: CSSProperties
  className?: string
  children?: ReactNode
}

export interface DescriptionsProps
  extends Omit<DescriptionsBaseProps, 'title' | 'extra' | 'items' | 'labelStyle' | 'contentStyle'>,
    HTMLAttributes<HTMLDivElement> {
  title?: ReactNode
  extra?: ReactNode
  items?: Array<
    Omit<DescriptionItemBase, 'label' | 'value' | 'content'> & {
      label?: ReactNode
      value?: ReactNode
      content?: ReactNode
    }
  >
  labelStyle?: CSSProperties
  contentStyle?: CSSProperties
  children?: ReactNode
}

function useViewportWidth() {
  const [width, setWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200,
  )
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return width
}

function nodeToText(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(nodeToText).join('')
  if (isValidElement(node)) {
    return nodeToText((node.props as { children?: ReactNode }).children)
  }
  return ''
}

function collectItemChildren(children: ReactNode): DescriptionItemBase[] {
  const list: DescriptionItemBase[] = []
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return
    if (child.type !== DescriptionsItem) return
    const p = child.props as DescriptionsItemProps
    const contentNode = p.children ?? p.content ?? p.value
    list.push({
      label: nodeToText(p.label),
      content: nodeToText(contentNode),
      span: p.span,
      rowspan: p.rowspan,
      labelAlign: p.labelAlign,
      align: p.align,
      labelClassName: p.labelClassName,
      contentClassName: p.contentClassName,
      labelStyle: p.labelStyle as DescriptionItemBase['labelStyle'],
      contentStyle: p.contentStyle as DescriptionItemBase['contentStyle'],
      className: p.className,
    })
  })
  return list
}

function labelAlignClass(
  cell: Pick<DescriptionsResolvedItem, 'labelAlign'>,
  root?: DescriptionsLabelAlign,
) {
  const align = cell.labelAlign ?? root
  if (align === 'right') return 'yp-descriptions__label--right'
  if (align === 'center') return 'yp-descriptions__label--center'
  return undefined
}

function renderRows(
  rows: DescriptionsResolvedItem[][],
  opts: {
    layout: 'horizontal' | 'vertical'
    stacked: boolean
    showColon: boolean
    colonText: string
    labelClassName?: string
    contentClassName?: string
    labelStyle?: CSSProperties
    contentStyle?: CSSProperties
    labelAlign?: DescriptionsLabelAlign
  },
) {
  return rows.map((row, ri) => (
    <tr key={ri}>
      {row.map((cell, ci) => {
        if (opts.stacked) {
          return (
            <td
              key={ci}
              className={[
                'yp-descriptions__cell',
                'yp-descriptions__cell--vertical',
                cell.className,
              ]
                .filter(Boolean)
                .join(' ')}
              colSpan={cell.span * 2}
              rowSpan={cell.rowspan > 1 ? cell.rowspan : undefined}
            >
              <div
                className={[
                  'yp-descriptions__label',
                  opts.labelClassName,
                  cell.labelClassName,
                  labelAlignClass(cell, opts.labelAlign),
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={
                  mergeDescriptionsStyles(
                    opts.labelStyle as never,
                    cell.labelStyle,
                  ) as CSSProperties
                }
              >
                <span className="yp-descriptions__label-text">{cell.label}</span>
                {opts.showColon ? (
                  <span className="yp-descriptions__colon">{opts.colonText}</span>
                ) : null}
              </div>
              <div
                className={[
                  'yp-descriptions__value',
                  opts.contentClassName,
                  cell.contentClassName,
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={
                  mergeDescriptionsStyles(
                    opts.contentStyle as never,
                    cell.contentStyle,
                  ) as CSSProperties
                }
              >
                {cell.displayValue}
              </div>
            </td>
          )
        }
        return (
          <Fragment key={ci}>
            <th
              className={[
                'yp-descriptions__label',
                opts.labelClassName,
                cell.labelClassName,
                labelAlignClass(cell, opts.labelAlign),
              ]
                .filter(Boolean)
                .join(' ')}
              style={
                mergeDescriptionsStyles(
                  opts.labelStyle as never,
                  cell.labelStyle,
                ) as CSSProperties
              }
              scope="row"
            >
              <span className="yp-descriptions__label-text">{cell.label}</span>
              {opts.showColon ? (
                <span className="yp-descriptions__colon">{opts.colonText}</span>
              ) : null}
            </th>
            <td
              className={[
                'yp-descriptions__value',
                opts.contentClassName,
                cell.contentClassName,
                cell.className,
              ]
                .filter(Boolean)
                .join(' ')}
              style={
                mergeDescriptionsStyles(
                  opts.contentStyle as never,
                  cell.contentStyle,
                ) as CSSProperties
              }
              colSpan={cell.span * 2 - 1}
              rowSpan={cell.rowspan > 1 ? cell.rowspan : undefined}
            >
              {cell.displayValue}
            </td>
          </Fragment>
        )
      })}
    </tr>
  ))
}

export const DescriptionsItem = function DescriptionsItem(
  _props: DescriptionsItemProps,
) {
  // 由父级 Children 扫描收集，自身不渲染可见内容
  return null
}
DescriptionsItem.displayName = 'YpDescriptionsItem'

export const Descriptions = forwardRef<HTMLDivElement, DescriptionsProps>(
  function Descriptions(
    {
      title,
      extra,
      column = 2,
      items = [],
      bordered,
      border,
      borderless,
      size,
      layout,
      direction,
      labelPlacement,
      itemLayout,
      colon = true,
      separator,
      tableLayout = 'fixed',
      labelStyle,
      contentStyle,
      labelClassName,
      contentClassName,
      labelAlign,
      contentEmptyPlaceholder,
      contentEmptyPlaceHolder,
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) {
    const width = useViewportWidth()
    const layoutResolved = resolveDescriptionsLayout({
      layout,
      direction,
      labelPlacement,
    })
    const itemLayoutResolved = resolveDescriptionsItemLayout(
      { itemLayout },
      layoutResolved,
    )
    const colonResolved = resolveDescriptionsColon({ colon, separator })
    const emptyPlaceholder = resolveDescriptionsEmptyPlaceholder({
      contentEmptyPlaceholder,
      contentEmptyPlaceHolder,
    })
    const columnResolved = resolveDescriptionsColumn(column, width)

    const childItems = useMemo(() => collectItemChildren(children), [children])
    const dataItems = useMemo(() => {
      if (childItems.length) return childItems
      return (items ?? []).map((item) => ({
        ...item,
        label: nodeToText(item.label),
        content:
          item.content !== undefined
            ? nodeToText(item.content as ReactNode)
            : nodeToText(item.value as ReactNode),
        value:
          item.value == null ||
          typeof item.value === 'string' ||
          typeof item.value === 'number' ||
          typeof item.value === 'boolean'
            ? item.value
            : nodeToText(item.value as ReactNode),
      })) as DescriptionItemBase[]
    }, [childItems, items])

    const rows = useMemo(
      () =>
        buildDescriptionsRows(dataItems, columnResolved, emptyPlaceholder, {
          ignoreSpan: layoutResolved === 'vertical',
        }),
      [dataItems, columnResolved, emptyPlaceholder, layoutResolved],
    )
    const colCount = columnResolved * 2

    const classes = descriptionsClassName(
      {
        bordered,
        border,
        borderless,
        size,
        layout: layoutResolved,
        itemLayout: itemLayoutResolved,
        showColon: colonResolved.show,
        tableLayout,
        labelAlign,
        colon,
        separator,
      },
      className,
    )

    return (
      <div {...rest} ref={ref} className={classes} style={style}>
        {title || extra ? (
          <div className="yp-descriptions__header">
            {title ? <div className="yp-descriptions__title">{title}</div> : null}
            {extra ? <div className="yp-descriptions__extra">{extra}</div> : null}
          </div>
        ) : null}
        <table
          className="yp-descriptions__table"
          style={
            tableLayout === 'fixed' ? { tableLayout: 'fixed' } : undefined
          }
        >
          <colgroup>
            {Array.from({ length: colCount }, (_, i) => (
              <col key={i} style={{ width: `${100 / colCount}%` }} />
            ))}
          </colgroup>
          <tbody>
            {renderRows(rows, {
              layout: layoutResolved,
              stacked:
                layoutResolved === 'vertical' ||
                itemLayoutResolved === 'vertical',
              showColon: colonResolved.show,
              colonText: colonResolved.text,
              labelClassName,
              contentClassName,
              labelStyle,
              contentStyle,
              labelAlign,
            })}
          </tbody>
        </table>
      </div>
    )
  },
)

Descriptions.displayName = 'YpDescriptions'
;(Descriptions as typeof Descriptions & { Item: typeof DescriptionsItem }).Item =
  DescriptionsItem

export default Descriptions
