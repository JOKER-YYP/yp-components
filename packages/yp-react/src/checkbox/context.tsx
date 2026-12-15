import { createContext, useContext } from 'react'
import type { CheckboxValue, ComponentSize } from 'yp-shared'

export interface CheckboxGroupContextValue {
  value: CheckboxValue[]
  disabled?: boolean
  readonly?: boolean
  name?: string
  size?: ComponentSize | string
  min?: number
  max?: number
  onChange: (next: CheckboxValue[], meta?: { value: CheckboxValue; checked: boolean }) => void
}

export const CheckboxGroupContext = createContext<CheckboxGroupContextValue | null>(null)

export function useCheckboxGroup() {
  return useContext(CheckboxGroupContext)
}
