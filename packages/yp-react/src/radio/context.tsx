import { createContext, useContext } from 'react'
import type { ComponentSize, RadioGroupOptionType, RadioValue } from 'yp-shared'

export interface RadioGroupContextValue {
  value?: RadioValue
  disabled?: boolean
  readonly?: boolean
  name?: string
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  optionType?: RadioGroupOptionType
  allowUncheck?: boolean
  onChange: (value: RadioValue | undefined) => void
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null)

export function useRadioGroup() {
  return useContext(RadioGroupContext)
}
