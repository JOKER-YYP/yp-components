import type { App, DefineComponent, Plugin } from 'vue'
import type * as Shared from 'yp-shared'

export type * from 'yp-shared'

export declare const Button: DefineComponent<Shared.ButtonBaseProps, {}, unknown>
export declare const ButtonGroup: DefineComponent<Shared.ButtonGroupBaseProps, {}, unknown>
export declare const Flex: DefineComponent<Shared.FlexBaseProps, {}, unknown>
export declare const Icon: DefineComponent<Shared.IconBaseProps, {}, unknown>
export declare const Divider: DefineComponent<Shared.DividerBaseProps, {}, unknown>
export declare const Space: DefineComponent<Shared.SpaceBaseProps, {}, unknown>
export declare const SpaceCompact: DefineComponent<Shared.SpaceCompactBaseProps, {}, unknown>
export declare const Row: DefineComponent<Shared.RowBaseProps, {}, unknown>
export declare const Col: DefineComponent<Shared.ColBaseProps, {}, unknown>
export declare const Layout: DefineComponent<Shared.LayoutBaseProps, {}, unknown>
export declare const LayoutHeader: DefineComponent<{}, {}, unknown>
export declare const LayoutFooter: DefineComponent<{}, {}, unknown>
export declare const LayoutContent: DefineComponent<{}, {}, unknown>
export declare const LayoutSider: DefineComponent<Shared.SiderBaseProps, {}, unknown>
export declare const Typography: DefineComponent<{}, {}, unknown>
export declare const Title: DefineComponent<Shared.TitleBaseProps, {}, unknown>
export declare const Text: DefineComponent<Shared.TextBaseProps, {}, unknown>
export declare const Paragraph: DefineComponent<Shared.ParagraphBaseProps, {}, unknown>
export declare const Link: DefineComponent<Shared.LinkBaseProps, {}, unknown>
export declare const Tag: DefineComponent<Shared.TagBaseProps, {}, unknown>
export declare const Badge: DefineComponent<Shared.BadgeBaseProps, {}, unknown>
export declare const BadgeRibbon: DefineComponent<Shared.BadgeRibbonBaseProps, {}, unknown>
export declare const Input: DefineComponent<Shared.InputBaseProps & { modelValue?: string }, {}, unknown>
export declare const InputNumber: DefineComponent<
  Shared.InputNumberBaseProps & { modelValue?: number | null },
  {},
  unknown
>
export declare const Checkbox: DefineComponent<
  Shared.CheckboxBaseProps & { modelValue?: boolean },
  {},
  unknown
>
export declare const CheckboxGroup: DefineComponent<
  { modelValue?: Array<string | number | boolean>; disabled?: boolean },
  {},
  unknown
>
export declare const Radio: DefineComponent<Shared.RadioBaseProps, {}, unknown>
export declare const RadioGroup: DefineComponent<
  { modelValue?: string | number | boolean; disabled?: boolean; optionType?: Shared.RadioGroupOptionType },
  {},
  unknown
>
export declare const Switch: DefineComponent<Shared.SwitchBaseProps & { modelValue?: boolean }, {}, unknown>
export declare const ConfigProvider: DefineComponent<Shared.ConfigProviderValue, {}, unknown>
export declare const Form: DefineComponent<
  Shared.FormBaseProps & { model?: Record<string, unknown>; rules?: Record<string, Shared.FormRule[]> },
  { validate: () => boolean },
  unknown
>
export declare const FormItem: DefineComponent<Shared.FormItemBaseProps & { rules?: Shared.FormRule[] }, {}, unknown>
export declare const Select: DefineComponent<
  Shared.SelectBaseProps & {
    modelValue?: string | number | Array<string | number> | null
    options?: Shared.SelectOption[]
  },
  {},
  unknown
>
export declare const Option: DefineComponent<{ value: string | number; label?: string; disabled?: boolean }, {}, unknown>
export declare const Cascader: DefineComponent<
  Shared.CascaderBaseProps & { modelValue?: Array<string | number>; options?: Shared.CascaderOption[] },
  {},
  unknown
>
export declare const DatePicker: DefineComponent<
  Shared.DatePickerBaseProps & { modelValue?: string | [string, string] | null },
  {},
  unknown
>
export declare const TimePicker: DefineComponent<Shared.TimePickerBaseProps & { modelValue?: string }, {}, unknown>
export declare const Upload: DefineComponent<
  Shared.UploadBaseProps & {
    fileList?: Shared.UploadFileItem[]
    beforeUpload?: (
      file: File,
      fileList: File[],
    ) => boolean | File | Blob | Promise<boolean | File | Blob>
  },
  {},
  unknown
>
export declare const ImgCrop: DefineComponent<Shared.ImgCropBaseProps, {}, unknown>
export declare const ImageCrop: DefineComponent<
  Shared.ImageCropBaseProps & { showActions?: boolean; fileName?: string },
  {},
  unknown
>
export declare const AutoComplete: DefineComponent<
  Shared.AutoCompleteBaseProps & { modelValue?: string },
  {},
  unknown
>
export declare const InputTag: DefineComponent<Shared.InputTagBaseProps & { modelValue?: string[] }, {}, unknown>
export declare const Slider: DefineComponent<
  Shared.SliderBaseProps & { modelValue?: Shared.SliderValue },
  {},
  unknown
>
export declare const Rate: DefineComponent<Shared.RateBaseProps & { modelValue?: number }, {}, unknown>
export declare const TreeSelect: DefineComponent<
  Shared.TreeSelectBaseProps & {
    modelValue?: Shared.TreeSelectModelValue
    options?: Shared.TreeSelectOption[]
  },
  {},
  unknown
>
export declare const Transfer: DefineComponent<
  Shared.TransferBaseProps & { modelValue?: Array<string | number>; dataSource?: Shared.TransferItem[] },
  {},
  unknown
>
export declare const Table: DefineComponent<Shared.TableBaseProps, {}, unknown>
export declare const Tree: DefineComponent<Shared.TreeBaseProps, {}, unknown>
export declare const Card: DefineComponent<Shared.CardBaseProps, {}, unknown>
export declare const Tabs: DefineComponent<Shared.TabsBaseProps & { modelValue?: string }, {}, unknown>
export declare const TabPane: DefineComponent<{ tabKey: string; label?: string; disabled?: boolean }, {}, unknown>
export declare const Menu: DefineComponent<Shared.MenuBaseProps, {}, unknown>
export declare const Breadcrumb: DefineComponent<Shared.BreadcrumbBaseProps, {}, unknown>
export declare const Steps: DefineComponent<Shared.StepsBaseProps, {}, unknown>
export declare const Collapse: DefineComponent<Shared.CollapseBaseProps & { modelValue?: string | string[] }, {}, unknown>
export declare const CollapsePanel: DefineComponent<{ panelKey: string; header?: string; disabled?: boolean }, {}, unknown>
export declare const Descriptions: DefineComponent<Shared.DescriptionsBaseProps, {}, unknown>
export declare const DescriptionsItem: DefineComponent<{
  label?: string
  value?: string | number | boolean | null
  content?: string | number | boolean | null
  span?: number
  rowspan?: number
}, {}, unknown>
export declare const Image: DefineComponent<Shared.ImageBaseProps, {}, unknown>
export declare const List: DefineComponent<Shared.ListBaseProps, {}, unknown>
export declare const ListItem: DefineComponent<{
  action?: string
  actions?: string[]
  extra?: string
  clickable?: boolean
}, {}, unknown>
export declare const ListItemMeta: DefineComponent<{
  title?: string
  description?: string
  avatar?: string
  image?: string
}, {}, unknown>
export declare const Statistic: DefineComponent<Shared.StatisticBaseProps, {}, unknown>
export declare const StatisticCountdown: DefineComponent<
  Shared.StatisticCountdownBaseProps,
  {},
  unknown
>
export declare const Timeline: DefineComponent<Shared.TimelineBaseProps, {}, unknown>
export declare const TimelineItem: DefineComponent<Shared.TimelineItemBase, {}, unknown>
export declare const Calendar: DefineComponent<
  Shared.CalendarBaseProps & { modelValue?: Shared.CalendarValue | Shared.CalendarValue[] },
  {},
  unknown
>

export declare function useConfig(): import('vue').ComputedRef<Shared.ConfigProviderValue>

declare const YpPlus: {
  install: Plugin['install']
  Button: typeof Button
  ButtonGroup: typeof ButtonGroup
  Flex: typeof Flex
  Icon: typeof Icon
  Divider: typeof Divider
  Space: typeof Space
  SpaceCompact: typeof SpaceCompact
  Row: typeof Row
  Col: typeof Col
  Layout: typeof Layout
  LayoutHeader: typeof LayoutHeader
  LayoutFooter: typeof LayoutFooter
  LayoutContent: typeof LayoutContent
  LayoutSider: typeof LayoutSider
  Typography: typeof Typography
  Title: typeof Title
  Text: typeof Text
  Paragraph: typeof Paragraph
  Link: typeof Link
  Tag: typeof Tag
  Badge: typeof Badge
  BadgeRibbon: typeof BadgeRibbon
  Input: typeof Input
  InputNumber: typeof InputNumber
  Checkbox: typeof Checkbox
  CheckboxGroup: typeof CheckboxGroup
  Radio: typeof Radio
  RadioGroup: typeof RadioGroup
  Switch: typeof Switch
  ConfigProvider: typeof ConfigProvider
  Form: typeof Form
  FormItem: typeof FormItem
  Select: typeof Select
  Option: typeof Option
  Cascader: typeof Cascader
  DatePicker: typeof DatePicker
  TimePicker: typeof TimePicker
  Upload: typeof Upload
  AutoComplete: typeof AutoComplete
  InputTag: typeof InputTag
  Slider: typeof Slider
  Rate: typeof Rate
  TreeSelect: typeof TreeSelect
  Transfer: typeof Transfer
}

export default YpPlus
export type { App }