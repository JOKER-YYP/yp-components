import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import {
  resolveResultClassName,
  resolveResultIcon,
  resolveResultSize,
  resolveResultStatus,
  resolveResultSubTitle,
  resolveResultTitle,
  resultClassName,
  resultPresetSvg,
  type ResultBaseProps,
} from 'yp-shared'

export interface ResultProps
  extends ResultBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Ant extra；亦可 children 作内容区 */
  extra?: ReactNode
  footer?: ReactNode
  action?: ReactNode
  /** 自定义图标节点（覆盖 props.icon 自定义） */
  iconNode?: ReactNode
  children?: ReactNode
}

export const Result = forwardRef<HTMLDivElement, ResultProps>(function Result(
  {
    status: statusProp,
    theme,
    icon,
    image,
    title,
    subTitle,
    subtitle,
    description,
    size,
    showIcon,
    className,
    customClass,
    extra,
    footer,
    action,
    iconNode,
    children,
    style,
    ...rest
  },
  ref,
) {
  const base = {
    status: statusProp,
    theme,
    icon,
    image,
    title,
    subTitle,
    subtitle,
    description,
    size,
    showIcon,
    className,
    customClass,
  }
  const status = resolveResultStatus(base)
  const sizeToken = resolveResultSize(size)
  const titleText = resolveResultTitle(base)
  const subText = resolveResultSubTitle(base)
  const iconState = resolveResultIcon(base)
  const extraNode = extra ?? footer ?? action

  let iconContent: ReactNode = null
  if (iconNode != null) {
    iconContent = iconNode
  } else if (iconState.mode === 'url') {
    iconContent = <img src={iconState.url} alt="" draggable={false} />
  } else if (iconState.mode === 'preset') {
    iconContent = (
      <span
        className="yp-result__preset"
        dangerouslySetInnerHTML={{ __html: resultPresetSvg(iconState.status) }}
      />
    )
  } else if (iconState.mode === 'custom') {
    iconContent = iconState.value as ReactNode
  }

  return (
    <div
      {...rest}
      ref={ref}
      role="status"
      className={resultClassName(
        { status, size: sizeToken },
        resolveResultClassName({ className, customClass }),
      )}
      style={style}
    >
      {iconState.mode !== 'none' || iconNode != null ? (
        <div className="yp-result__icon">{iconContent}</div>
      ) : null}

      {titleText ? <div className="yp-result__title">{titleText}</div> : null}
      {subText ? <div className="yp-result__subtitle">{subText}</div> : null}
      {children ? <div className="yp-result__content">{children}</div> : null}
      {extraNode ? <div className="yp-result__extra">{extraNode}</div> : null}
    </div>
  )
})

Result.displayName = 'YpResult'
export default Result
