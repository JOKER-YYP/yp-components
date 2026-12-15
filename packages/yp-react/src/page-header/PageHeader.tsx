import {
  forwardRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  pageHeaderClassName,
  resolvePageHeaderBackText,
  resolvePageHeaderShowBack,
  resolvePageHeaderSubtitle,
  resolvePageHeaderTitle,
  type PageHeaderBaseProps,
} from 'yp-shared'

export interface PageHeaderProps
  extends PageHeaderBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'content' | 'title'> {
  children?: ReactNode
  onBack?: (e: React.MouseEvent<HTMLButtonElement>) => void
  breadcrumb?: ReactNode
  header?: ReactNode
  avatar?: ReactNode
  tags?: ReactNode
  footer?: ReactNode
  titleNode?: ReactNode
  subtitleNode?: ReactNode
  contentNode?: ReactNode
  extraNode?: ReactNode
  backNode?: ReactNode
  icon?: ReactNode
}

export const PageHeader = forwardRef<HTMLDivElement, PageHeaderProps>(
  function PageHeader(
    {
      title,
      subtitle,
      subTitle,
      content,
      extra,
      back,
      backIcon,
      backText,
      ghost = false,
      bordered = true,
      className,
      style,
      children,
      onBack,
      breadcrumb,
      header,
      avatar,
      tags,
      footer,
      titleNode,
      subtitleNode,
      contentNode,
      extraNode,
      backNode,
      icon,
      ...rest
    },
    ref,
  ) {
    const props = {
      title,
      subtitle,
      subTitle,
      content,
      extra,
      back,
      backIcon,
      backText,
      ghost,
      bordered,
    }
    const showBack = resolvePageHeaderShowBack(props, !!onBack)
    const headingTitle = resolvePageHeaderTitle(props)
    const headingSubtitle = resolvePageHeaderSubtitle(props)
    const backLabel =
      backText != null
        ? resolvePageHeaderBackText(backText)
        : content && title
          ? title
          : content && !title
            ? resolvePageHeaderBackText(undefined)
            : ''
    const backIconText =
      typeof backIcon === 'string' ? backIcon : '←'

    return (
      <div
        {...rest}
        ref={ref}
        className={pageHeaderClassName(
          props,
          { hasFooter: !!footer, hasContent: !!children },
          className,
        )}
        style={style}
      >
        {header ? <div className="yp-page-header__header">{header}</div> : null}
        {breadcrumb ? (
          <div className="yp-page-header__breadcrumb">{breadcrumb}</div>
        ) : null}

        <div className="yp-page-header__heading">
          {showBack ? (
            <button
              type="button"
              className="yp-page-header__back"
              aria-label="back"
              onClick={onBack as ButtonHTMLAttributes<HTMLButtonElement>['onClick']}
            >
              <span className="yp-page-header__back-icon">
                {backNode ?? icon ?? backIconText}
              </span>
              {backLabel ? (
                <span className="yp-page-header__back-text">{backLabel}</span>
              ) : null}
            </button>
          ) : null}

          {avatar ? (
            <div className="yp-page-header__avatar">{avatar}</div>
          ) : null}

          <div className="yp-page-header__main">
            <div className="yp-page-header__title-row">
              {headingTitle || titleNode || contentNode ? (
                <h1 className="yp-page-header__title">
                  {titleNode ?? contentNode ?? headingTitle}
                </h1>
              ) : null}
              {tags ? <div className="yp-page-header__tags">{tags}</div> : null}
            </div>
            {headingSubtitle || subtitleNode ? (
              <div className="yp-page-header__subtitle">
                {subtitleNode ?? headingSubtitle}
              </div>
            ) : null}
          </div>

          {extra || extraNode ? (
            <div className="yp-page-header__extra">{extraNode ?? extra}</div>
          ) : null}
        </div>

        {children ? (
          <div className="yp-page-header__content">{children}</div>
        ) : null}
        {footer ? <div className="yp-page-header__footer">{footer}</div> : null}
      </div>
    )
  },
)
PageHeader.displayName = 'YpPageHeader'
export default PageHeader
