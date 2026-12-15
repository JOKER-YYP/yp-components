import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  buildQRCodeSVG,
  drawQRCodeToCanvas,
  qrcodeClassName,
  qrcodeStatusLabel,
  resolveQRCodeBgColor,
  resolveQRCodeBordered,
  resolveQRCodeErrorLevel,
  resolveQRCodeIcon,
  resolveQRCodeIconSize,
  resolveQRCodeValue,
  type QRCodeBaseProps,
  type QRCodeStatus,
  type QRCodeStatusRenderInfo,
} from 'yp-shared'

export interface QRCodeProps
  extends QRCodeBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  onRefresh?: () => void
  statusRender?: (info: QRCodeStatusRenderInfo) => ReactNode
}

export interface QRCodeRef {
  toDataURL: (type?: string, quality?: number) => string
  download: (fileName?: string) => void
}

export const QRCode = forwardRef<QRCodeRef, QRCodeProps>(function QRCode(
  props,
  ref,
) {
  const {
    value = '',
    size: sizeProp = 160,
    color = '#000',
    bgColor,
    backgroundColor,
    errorLevel,
    level,
    errorCorrectionLevel,
    boostLevel = true,
    type = 'canvas',
    icon,
    iconSrc,
    iconSize,
    iconBackgroundColor = '#fff',
    iconBorderRadius = 4,
    bordered,
    borderless = false,
    marginSize = 1,
    padding = 0,
    status = 'active',
    onRefresh,
    statusRender,
    className,
    style,
    ...rest
  } = props

  const size = Math.max(48, Number(sizeProp) || 160)
  const renderType = type === 'svg' ? 'svg' : 'canvas'
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [svgHtml, setSvgHtml] = useState('')

  const resolvedLevel = resolveQRCodeErrorLevel({
    errorLevel,
    level,
    errorCorrectionLevel,
  })
  const resolvedBg = resolveQRCodeBgColor({ bgColor, backgroundColor })
  const iconUrl = resolveQRCodeIcon({ icon, iconSrc })
  const isBordered = resolveQRCodeBordered({ bordered, borderless })
  const iconSizeResolved = useMemo(
    () => resolveQRCodeIconSize(iconSize, size),
    [iconSize, size],
  )
  const statusResolved: QRCodeStatus = status ?? 'active'
  const statusLabel = qrcodeStatusLabel(statusResolved)

  const paint = useCallback(async () => {
    const common = {
      value,
      size,
      color,
      bgColor: resolvedBg,
      errorLevel: resolvedLevel,
      boostLevel: boostLevel !== false,
      marginSize,
      icon: iconUrl || undefined,
      iconSize: iconSizeResolved,
      iconBackgroundColor,
      iconBorderRadius,
    }
    if (renderType === 'svg') {
      setSvgHtml(buildQRCodeSVG(common))
      return
    }
    const canvas = canvasRef.current
    if (!canvas) return
    await drawQRCodeToCanvas(canvas, common)
  }, [
    value,
    size,
    color,
    resolvedBg,
    resolvedLevel,
    boostLevel,
    marginSize,
    iconUrl,
    iconSizeResolved,
    iconBackgroundColor,
    iconBorderRadius,
    renderType,
  ])

  useEffect(() => {
    void paint()
  }, [paint])

  useImperativeHandle(
    ref,
    () => ({
      toDataURL(t = 'image/png', quality?: number) {
        if (renderType === 'svg') {
          return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgHtml)}`
        }
        return canvasRef.current?.toDataURL(t, quality) ?? ''
      },
      download(fileName = 'qrcode.png') {
        if (renderType === 'svg') {
          const blob = new Blob([svgHtml], {
            type: 'image/svg+xml;charset=utf-8',
          })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = fileName.endsWith('.svg')
            ? fileName
            : fileName.replace(/\.png$/i, '.svg')
          a.click()
          URL.revokeObjectURL(url)
          return
        }
        const url = canvasRef.current?.toDataURL('image/png')
        if (!url) return
        const a = document.createElement('a')
        a.href = url
        a.download = fileName
        a.click()
      },
    }),
    [renderType, svgHtml],
  )

  const rootCls = qrcodeClassName(
    {
      bordered: isBordered,
      status: statusResolved,
      type: renderType,
    },
    className,
  )

  const rootStyle: CSSProperties = {
    ...style,
    padding: padding ? `${padding}px` : style?.padding,
    width: style?.width ?? 'fit-content',
  }

  const wrapStyle: CSSProperties = { width: size, height: size }
  const textValue = resolveQRCodeValue(value)
  const ariaLabel =
    statusResolved !== 'active'
      ? `${statusLabel}${textValue ? `：${textValue}` : ''}`
      : textValue
        ? `二维码：${textValue}`
        : '二维码'

  const handleRefresh = () => onRefresh?.()

  const defaultMask = useMemo(() => {
    if (statusResolved === 'loading') {
      return <span className="yp-qrcode__spinner" aria-hidden />
    }
    if (statusResolved === 'expired') {
      return (
        <>
          <span className="yp-qrcode__mask-text">{statusLabel}</span>
          <button
            type="button"
            className="yp-qrcode__refresh"
            onClick={handleRefresh}
          >
            点击刷新
          </button>
        </>
      )
    }
    if (statusResolved === 'scanned') {
      return <span className="yp-qrcode__mask-text">{statusLabel}</span>
    }
    return null
  }, [statusResolved, statusLabel]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      {...rest}
      className={rootCls}
      style={rootStyle}
      role="img"
      aria-label={ariaLabel}
    >
      <div className="yp-qrcode__canvas-wrap" style={wrapStyle}>
        {renderType === 'canvas' ? (
          <canvas
            ref={canvasRef}
            className="yp-qrcode__canvas"
            width={size}
            height={size}
          />
        ) : (
          <div
            className="yp-qrcode__svg"
            style={{ width: size, height: size }}
            dangerouslySetInnerHTML={{ __html: svgHtml }}
          />
        )}

        {statusResolved !== 'active' ? (
          <div
            className={`yp-qrcode__mask yp-qrcode__mask--${statusResolved}`}
          >
            {statusRender
              ? statusRender({
                  status: statusResolved,
                  onRefresh: handleRefresh,
                })
              : defaultMask}
          </div>
        ) : null}
      </div>
    </div>
  )
})

QRCode.displayName = 'YpQRCode'
export default QRCode
