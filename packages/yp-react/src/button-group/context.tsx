import { createContext, useContext } from 'react'
import type { ButtonGroupContextValue } from 'yp-shared'

export const ButtonGroupContext = createContext<ButtonGroupContextValue | null>(null)

export function useButtonGroup() {
  return useContext(ButtonGroupContext)
}
