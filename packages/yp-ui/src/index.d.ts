import type { PluginFunction, VueConstructor } from 'vue'
import type * as Shared from 'yp-shared'

export type * from 'yp-shared'

export declare const Button: VueConstructor
export declare const ButtonGroup: VueConstructor
export declare const Flex: VueConstructor
export declare const Icon: VueConstructor
export declare const Divider: VueConstructor
export declare const Space: VueConstructor
export declare const SpaceCompact: VueConstructor
export declare const Row: VueConstructor
export declare const Col: VueConstructor
export declare const Layout: VueConstructor
export declare const LayoutHeader: VueConstructor
export declare const LayoutFooter: VueConstructor
export declare const LayoutContent: VueConstructor
export declare const LayoutSider: VueConstructor
export declare const Typography: VueConstructor
export declare const Title: VueConstructor
export declare const Text: VueConstructor
export declare const Paragraph: VueConstructor
export declare const Link: VueConstructor
export declare const Tag: VueConstructor
export declare const Badge: VueConstructor
export declare const BadgeRibbon: VueConstructor
export declare const Input: VueConstructor
export declare const InputNumber: VueConstructor
export declare const Checkbox: VueConstructor
export declare const CheckboxGroup: VueConstructor
export declare const Radio: VueConstructor
export declare const RadioGroup: VueConstructor
export declare const Switch: VueConstructor
export declare const ConfigProvider: VueConstructor
export declare const Form: VueConstructor
export declare const FormItem: VueConstructor
export declare const Select: VueConstructor
export declare const Option: VueConstructor
export declare const Cascader: VueConstructor
export declare const DatePicker: VueConstructor
export declare const TimePicker: VueConstructor
export declare const Upload: VueConstructor
export declare const ImgCrop: VueConstructor
export declare const ImageCrop: VueConstructor
export declare const AutoComplete: VueConstructor
export declare const InputTag: VueConstructor
export declare const Slider: VueConstructor
export declare const Rate: VueConstructor
export declare const TreeSelect: VueConstructor
export declare const Transfer: VueConstructor

export declare function useConfig(): Shared.ConfigProviderValue

declare const YpUI: {
  install: PluginFunction<unknown>
  Button: VueConstructor
  ButtonGroup: VueConstructor
  Flex: VueConstructor
  Icon: VueConstructor
  Divider: VueConstructor
  Space: VueConstructor
  SpaceCompact: VueConstructor
  Row: VueConstructor
  Col: VueConstructor
  Layout: VueConstructor
  LayoutHeader: VueConstructor
  LayoutFooter: VueConstructor
  LayoutContent: VueConstructor
  LayoutSider: VueConstructor
  Typography: VueConstructor
  Title: VueConstructor
  Text: VueConstructor
  Paragraph: VueConstructor
  Link: VueConstructor
  Tag: VueConstructor
  Badge: VueConstructor
  BadgeRibbon: VueConstructor
  Input: VueConstructor
  InputNumber: VueConstructor
  Checkbox: VueConstructor
  CheckboxGroup: VueConstructor
  Radio: VueConstructor
  RadioGroup: VueConstructor
  Switch: VueConstructor
  ConfigProvider: VueConstructor
  Form: VueConstructor
  FormItem: VueConstructor
  Select: VueConstructor
  Option: VueConstructor
  Cascader: VueConstructor
  DatePicker: VueConstructor
  TimePicker: VueConstructor
  Upload: VueConstructor
  ImgCrop: VueConstructor
  ImageCrop: VueConstructor
  AutoComplete: VueConstructor
  InputTag: VueConstructor
  Slider: VueConstructor
  Rate: VueConstructor
  TreeSelect: VueConstructor
  Transfer: VueConstructor
  Table: VueConstructor
  Tree: VueConstructor
  Card: VueConstructor
  Tabs: VueConstructor
  TabPane: VueConstructor
  Menu: VueConstructor
  Breadcrumb: VueConstructor
  Steps: VueConstructor
  Collapse: VueConstructor
  CollapsePanel: VueConstructor
  Descriptions: VueConstructor
  DescriptionsItem: VueConstructor
  Image: VueConstructor
  List: VueConstructor
  ListItem: VueConstructor
  ListItemMeta: VueConstructor
  Statistic: VueConstructor
  StatisticCountdown: VueConstructor
  Timeline: VueConstructor
  TimelineItem: VueConstructor
}

export default YpUI