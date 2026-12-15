import { Radio } from './Radio'
import { RadioButton } from './RadioButton'
import { RadioGroup } from './RadioGroup'

type RadioComponent = typeof Radio & {
  Group: typeof RadioGroup
  Button: typeof RadioButton
}

const RadioWithExtras = Radio as RadioComponent
RadioWithExtras.Group = RadioGroup
RadioWithExtras.Button = RadioButton

export { RadioWithExtras as Radio, RadioButton, RadioGroup }
export type { RadioProps } from './Radio'
export type { RadioButtonProps } from './RadioButton'
export type { RadioGroupProps } from './RadioGroup'
export default RadioWithExtras
