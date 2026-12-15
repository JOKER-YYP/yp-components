import { Checkbox } from './Checkbox'
import { CheckboxGroup } from './CheckboxGroup'

type CheckboxComponent = typeof Checkbox & {
  Group: typeof CheckboxGroup
}

const CheckboxWithGroup = Checkbox as CheckboxComponent
CheckboxWithGroup.Group = CheckboxGroup

export { CheckboxWithGroup as Checkbox, CheckboxGroup }
export type { CheckboxProps } from './Checkbox'
export type { CheckboxGroupProps } from './CheckboxGroup'
export default CheckboxWithGroup
