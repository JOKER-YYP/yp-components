import { Form } from './Form'
import { FormItem } from './FormItem'

type FormComponent = typeof Form & {
  Item: typeof FormItem
}

const FormWithItem = Form as FormComponent
FormWithItem.Item = FormItem

export { FormWithItem as Form, FormItem }
export type { FormProps, FormRef } from './Form'
export type { FormItemProps } from './FormItem'
export default FormWithItem
