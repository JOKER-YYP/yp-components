import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
} from 'react'
import {
  resolveStreamTextActive,
  resolveStreamTextChunk,
  resolveStreamTextContent,
  resolveStreamTextCursor,
  resolveStreamTextInstant,
  resolveStreamTextPlaying,
  resolveStreamTextResumeIndex,
  resolveStreamTextSpeed,
  sliceStreamTextVisible,
  streamTextClassName,
  type StreamTextBaseProps,
} from 'yp-shared'

export interface StreamTextProps
  extends StreamTextBaseProps,
    Omit<HTMLAttributes<HTMLSpanElement>, 'content'> {
  onStart?: () => void
  onTyping?: (index: number) => void
  onFinish?: () => void
}

export interface StreamTextRef {
  start: () => void
  pause: () => void
  resume: () => void
  skip: () => void
  restart: () => void
}

export const StreamText = forwardRef<StreamTextRef, StreamTextProps>(
  function StreamText(
    {
      content,
      text,
      chunk,
      chunkSize,
      speed,
      interval,
      cursor = true,
      active = true,
      instant = false,
      playing: playingProp,
      block = false,
      className,
      onStart,
      onTyping,
      onFinish,
      ...rest
    },
    ref,
  ) {
    const props = {
      content,
      text,
      chunk,
      chunkSize,
      speed,
      interval,
      cursor,
      active,
      instant,
      playing: playingProp,
      block,
    }

    const fullText = resolveStreamTextContent(props)
    const chunkVal = resolveStreamTextChunk(props)
    const speedVal = resolveStreamTextSpeed(props)
    const cursorOpt = resolveStreamTextCursor(props)
    const activeVal = resolveStreamTextActive(props)
    const instantVal = resolveStreamTextInstant(props)
    const playing = resolveStreamTextPlaying(props)

    const [index, setIndex] = useState(0)
    const [typing, setTyping] = useState(false)
    const timerRef = useRef(0)
    const lastFullRef = useRef(fullText)
    const indexRef = useRef(0)

    indexRef.current = index

    const visible = sliceStreamTextVisible(fullText, index)
    const showCursor = cursorOpt.show && typing && index < fullText.length

    const clearTimer = useCallback(() => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
        timerRef.current = 0
      }
    }, [])

    const scheduleStep = useCallback(() => {
      clearTimer()
      if (!playing || instantVal) return
      if (indexRef.current >= fullText.length) {
        setTyping(false)
        onFinish?.()
        return
      }
      timerRef.current = window.setTimeout(() => {
        const next = Math.min(fullText.length, indexRef.current + chunkVal)
        indexRef.current = next
        setIndex(next)
        onTyping?.(next)
        if (next >= fullText.length) {
          setTyping(false)
          onFinish?.()
          return
        }
        scheduleStep()
      }, speedVal)
    }, [
      chunkVal,
      clearTimer,
      fullText.length,
      instantVal,
      onFinish,
      onTyping,
      playing,
      speedVal,
    ])

    const start = useCallback(() => {
      if (instantVal) {
        clearTimer()
        setTyping(false)
        setIndex(fullText.length)
        indexRef.current = fullText.length
        return
      }
      if (indexRef.current >= fullText.length) {
        indexRef.current = 0
        setIndex(0)
      }
      setTyping(true)
      onStart?.()
      scheduleStep()
    }, [clearTimer, fullText.length, instantVal, onStart, scheduleStep])

    const pause = useCallback(() => {
      clearTimer()
      setTyping(false)
    }, [clearTimer])

    const resume = useCallback(() => {
      if (instantVal || indexRef.current >= fullText.length) return
      setTyping(true)
      scheduleStep()
    }, [fullText.length, instantVal, scheduleStep])

    const skip = useCallback(() => {
      clearTimer()
      setTyping(false)
      setIndex(fullText.length)
      indexRef.current = fullText.length
      onFinish?.()
    }, [clearTimer, fullText.length, onFinish])

    const restart = useCallback(() => {
      clearTimer()
      indexRef.current = 0
      setIndex(0)
      lastFullRef.current = fullText
      setTyping(false)
      if (instantVal) {
        setIndex(fullText.length)
        indexRef.current = fullText.length
        return
      }
      if (activeVal) start()
    }, [activeVal, clearTimer, fullText, instantVal, start])

    useImperativeHandle(ref, () => ({
      start,
      pause,
      resume,
      skip,
      restart,
    }))

    useEffect(() => {
      const resumeAt = resolveStreamTextResumeIndex(
        lastFullRef.current,
        indexRef.current,
        fullText,
      )
      const nextIndex = Math.min(
        Math.max(resumeAt, indexRef.current),
        fullText.length,
      )
      indexRef.current = nextIndex
      setIndex(nextIndex)
      lastFullRef.current = fullText

      if (instantVal) {
        clearTimer()
        setTyping(false)
        setIndex(fullText.length)
        indexRef.current = fullText.length
        return
      }
      if (!activeVal) return
      if (nextIndex < fullText.length && playing) start()
    }, [fullText, instantVal, activeVal, playing, start, clearTimer])

    useEffect(() => () => clearTimer(), [clearTimer])

    const rootClass = useMemo(
      () =>
        streamTextClassName({
          typing,
          block,
          className,
        }),
      [typing, block, className],
    )

    return (
      <span className={rootClass} {...rest}>
        <span className="yp-stream-text__body">{visible}</span>
        {showCursor ? (
          <span className="yp-stream-text__cursor" aria-hidden="true">
            {cursorOpt.char}
          </span>
        ) : null}
      </span>
    )
  },
)