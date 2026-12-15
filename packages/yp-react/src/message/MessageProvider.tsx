import type { ReactNode } from 'react'

export interface MessageProviderProps {
  children?: ReactNode
}

export function MessageProvider({ children }: MessageProviderProps) {
  return children
}

MessageProvider.displayName = 'YpMessageProvider'