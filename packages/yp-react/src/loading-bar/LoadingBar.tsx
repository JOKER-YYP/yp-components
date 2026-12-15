import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import {
  getLoadingBarApi,
  loadingBarClassName,
  resolveLoadingBarHeight,
  resolveLoadingBarPercent,
  styleValueToObject,
  type LoadingBarApi,
  type LoadingBarBaseProps,
  type LoadingBarConfig,
} from 'yp-shared'

export interface LoadingBarProps
  extends LoadingBarBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  keepMounted?: boolean
  children?: ReactNode
}

export const loadingBar: LoadingBarApi = getLoadingBarApi()

export const LoadingBar = forwardRef<HTMLDivElement, LoadingBarProps>(function LoadingBar(
  {
    status,
    percent,
    progress,
    height,
    color,
    successColor,
    errorColor,
    zIndex = 2000,
    showSpinner = false,
    containerClass,
    containerStyle,
    loadingBarStyle,
    className,
    customClass,
    keepMounted,
    style,
    ...rest
  },
  ref,
) {
  const statusResolved = status || 'idle'
  const visible =
    statusResolved === 'loading' ||
    statusResolved === 'success' ||
    statusResolved === 'error' ||
    statusResolved === 'finishing'
  const p = resolveLoadingBarPercent({ status, percent, progress })

  const rootStyle: CSSProperties = {
    ...styleValueToObject(containerStyle),
    ...(style as CSSProperties),
    opacity: visible ? 1 : 0,
    zIndex,
    height: resolveLoadingBarHeight(height),
  }
  if (color) (rootStyle as Record<string, string>)['--yp-loading-bar-color'] = color
  if (successColor) (rootStyle as Record<string, string>)['--yp-loading-bar-success'] = successColor
  if (errorColor) (rootStyle as Record<string, string>)['--yp-loading-bar-error'] = errorColor

  const map = loadingBarStyle
  const statusStyle =
    statusResolved === 'error'
      ? map?.error
      : statusResolved === 'success' || statusResolved === 'finishing'
        ? map?.success
        : map?.loading

  if (!visible && !keepMounted) return null

  return (
    <div
      {...rest}
      ref={ref}
      className={loadingBarClassName({
        status: statusResolved === 'idle' ? undefined : statusResolved,
        className,
        customClass,
        containerClass,
      })}
      style={rootStyle}
    >
      <div
        className="yp-loading-bar__inner"
        style={{ ...styleValueToObject(statusStyle), width: `${p}%` }}
      >
        <div className="yp-loading-bar__peg" />
      </div>
      {showSpinner && statusResolved === 'loading' ? (
        <div className="yp-loading-bar__spinner">
          <div className="yp-loading-bar__spinner-icon" />
        </div>
      ) : null}
    </div>
  )
})
LoadingBar.displayName = 'YpLoadingBar'

export type { LoadingBarConfig }
export default LoadingBar
