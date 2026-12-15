import { createContext } from 'react'
import type { TimelineModeResolved } from 'yp-shared'

export interface TimelineContextValue {
  mode: TimelineModeResolved
  alternateReverse: boolean
}

export const TimelineContext = createContext<TimelineContextValue>({
  mode: 'left',
  alternateReverse: false,
})
