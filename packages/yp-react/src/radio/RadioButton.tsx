import { forwardRef } from 'react'
import { Radio, type RadioProps } from './Radio'

export type RadioButtonProps = Omit<RadioProps, 'button' | 'type'>

export const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(function RadioButton(
  props,
  ref,
) {
  return <Radio {...props} ref={ref} button />
})

RadioButton.displayName = 'YpRadioButton'
export default RadioButton
