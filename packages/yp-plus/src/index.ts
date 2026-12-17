import type { App, Plugin } from 'vue'
import 'yp-theme/index.css'
import { Button } from './button'
import { Icon } from './icon'
import { Divider } from './divider'
import { Space, SpaceCompact } from './space'
import { Row, Col } from './grid'
import {
  Layout,
  LayoutHeader,
  LayoutFooter,
  LayoutContent,
  LayoutSider,
  LayoutAside,
} from './layout'
import { Typography, Title, Text, Paragraph, Link } from './typography'
import { Tag } from './tag'
import { Badge, BadgeRibbon } from './badge'
import { Input } from './input'
import { InputNumber } from './input-number'
import { Checkbox, CheckboxGroup } from './checkbox'
import { Radio, RadioButton, RadioGroup } from './radio'
import { Switch } from './switch'
import { ConfigProvider } from './config-provider'
import { Form, FormItem } from './form'
import { Select, Option } from './select'
import { Cascader } from './cascader'
import { DatePicker } from './date-picker'
import { TimePicker } from './time-picker'
import { Upload } from './upload'
import { ImgCrop } from './img-crop'
import { ImageCrop } from './image-crop'
import { AutoComplete } from './auto-complete'
import { InputTag } from './input-tag'
import { Slider } from './slider'
import { Rate } from './rate'
import { TreeSelect } from './tree-select'
import { Transfer } from './transfer'
import { Tooltip } from './tooltip'
import { Popover } from './popover'
import { Popconfirm } from './popconfirm'
import { Dropdown } from './dropdown'
import { Modal, modalConfirm } from './modal'
import { Drawer } from './drawer'
import { Message, MessageProvider } from './message'
import { Notification } from './notification'
import Spin, { createSpinService, spinServiceApi } from './spin'
import { Alert } from './alert'
import { Empty } from './empty'
import { Pagination } from './pagination'
import { Table } from './table'
import { Tree } from './tree'
import { Card } from './card'
import { Tabs, TabPane } from './tabs'
import { Menu } from './menu'
import { Breadcrumb } from './breadcrumb'
import { Steps } from './steps'
import { Collapse, CollapsePanel } from './collapse'
import { Descriptions, DescriptionsItem } from './descriptions'
import { Image } from './image'
import { Progress } from './progress'
import { Result } from './result'
import { Skeleton, SkeletonItem } from './skeleton'
import { Avatar, AvatarGroup } from './avatar'
import { List, ListItem, ListItemMeta } from './list'
import { Segmented } from './segmented'
import { Affix } from './affix'
import { BackTop } from './back-top'
import { Anchor } from './anchor'
import { Carousel, CarouselItem } from './carousel'
import { Timeline, TimelineItem } from './timeline'
import { Statistic, StatisticCountdown } from './statistic'
import { Watermark } from './watermark'
import { QRCode } from './qrcode'
import { Tour } from './tour'
import { FloatButton, FloatButtonGroup } from './float-button'
import { Scrollbar } from './scrollbar'
import { Splitter, SplitterPanel } from './splitter'
import { Mention } from './mention'
import { InputOTP } from './input-otp'
import { LoadingBar, LoadingBarProvider, loadingBar, useLoadingBar } from './loading-bar'
import { Ellipsis } from './ellipsis'
import { ColorPicker } from './color-picker'
import { Calendar } from './calendar'
import { Comment } from './comment'
import { ButtonGroup } from './button-group'
import { Flex } from './flex'
import {
  Container,
  ContainerHeader,
  ContainerAside,
  ContainerSider,
  ContainerMain,
  ContainerContent,
  ContainerFooter,
} from './container'
import { PageHeader } from './page-header'
import { Search } from './search'
import { RangeInput } from './range-input'
import { InputAdornment } from './input-adornment'
import { DynamicInput } from './dynamic-input'
import { App } from './app'
import { Marquee } from './marquee'
import { NumberAnimation } from './number-animation'
import { StreamText } from './stream-text'
import { GridLayout, GridItem } from './grid-layout'
import { Code } from './code'
import { Capture } from './capture'
import { Copy } from './copy'
import { VirtualList } from './virtual-list'
import { Markdown } from './markdown'
import { Bubble, BubbleList } from './bubble'
import { Conversations } from './conversations'
import { ContextMenu } from './context-menu'
import { CheckCard, CheckCardGroup } from './check-card'
import { InfiniteScroll } from './infinite-scroll'
import { JsonViewer } from './json-viewer'
import { Diff } from './diff'

const ModalWithConfirm = Object.assign(Modal, { confirm: modalConfirm })

const components = [
  Button,
  Icon,
  Divider,
  Space,
  SpaceCompact,
  Row,
  Col,
  Layout,
  LayoutHeader,
  LayoutFooter,
  LayoutContent,
  LayoutSider,
  LayoutAside,
  Typography,
  Title,
  Text,
  Paragraph,
  Link,
  Tag,
  Badge,
  BadgeRibbon,
  Input,
  InputNumber,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioButton,
  RadioGroup,
  Switch,
  ConfigProvider,
  Form,
  FormItem,
  Select,
  Option,
  Cascader,
  DatePicker,
  TimePicker,
  Upload,
  ImgCrop,
  ImageCrop,
  AutoComplete,
  InputTag,
  Slider,
  Rate,
  TreeSelect,
  Transfer,
  Tooltip,
  Popover,
  Popconfirm,
  Dropdown,
  ModalWithConfirm,
  Drawer,
  MessageProvider,
  Spin,
  Alert,
  Empty,
  Pagination,
  Table,
  Tree,
  Card,
  Tabs,
  TabPane,
  Menu,
  Breadcrumb,
  Steps,
  Collapse,
  CollapsePanel,
  Descriptions,
  DescriptionsItem,
  Image,
  Progress,
  Result,
  Skeleton,
  SkeletonItem,
  Avatar,
  AvatarGroup,
  List,
  ListItem,
  ListItemMeta,
  Segmented,
  Affix,
  BackTop,
  Anchor,
  Carousel,
  CarouselItem,
  Timeline,
  TimelineItem,
  Statistic,
  StatisticCountdown,
  Watermark,
  QRCode,
  Tour,
  FloatButton,
  FloatButtonGroup,
  Scrollbar,
  Splitter,
  SplitterPanel,
  Mention,
  InputOTP,
  LoadingBar,
  LoadingBarProvider,
  Ellipsis,
  ColorPicker,
  Calendar,
  Comment,
  ButtonGroup,
  Flex,
  Container,
  ContainerHeader,
  ContainerAside,
  ContainerSider,
  ContainerMain,
  ContainerContent,
  ContainerFooter,
  PageHeader,
  Search,
  RangeInput,
  InputAdornment,
  DynamicInput,
  App,
  Marquee,
  NumberAnimation,
  StreamText,
  GridLayout,
  GridItem,
  Code,
  Capture,
  Copy,
  VirtualList,
  Markdown,
  Bubble,
  BubbleList,
  Conversations,
  ContextMenu,
  CheckCard,
  CheckCardGroup,
  InfiniteScroll,
  JsonViewer,
  Diff,
]

const install: Plugin['install'] = (app: App) => {
  components.forEach((component) => {
    const name = (component as { name?: string }).name
    if (name) app.component(name, component)
  })
  app.config.globalProperties.$message = Message
  app.config.globalProperties.$notification = Notification
  app.config.globalProperties.$loading = createSpinService
  app.config.globalProperties.$spin = Spin
}

export {
  Button,
  Icon,
  Divider,
  Space,
  SpaceCompact,
  Row,
  Col,
  Layout,
  LayoutHeader,
  LayoutFooter,
  LayoutContent,
  LayoutSider,
  LayoutAside,
  Typography,
  Title,
  Text,
  Paragraph,
  Link,
  Tag,
  Badge,
  BadgeRibbon,
  Input,
  InputNumber,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioButton,
  RadioGroup,
  Switch,
  ConfigProvider,
  Form,
  FormItem,
  Select,
  Option,
  Cascader,
  DatePicker,
  TimePicker,
  Upload,
  ImgCrop,
  ImageCrop,
  AutoComplete,
  InputTag,
  Slider,
  Rate,
  TreeSelect,
  Transfer,
  Tooltip,
  Popover,
  Popconfirm,
  Dropdown,
  ModalWithConfirm as Modal,
  Drawer,
  Spin,
  Alert,
  Empty,
  Pagination,
  Table,
  Tree,
  Card,
  Tabs,
  TabPane,
  Menu,
  Breadcrumb,
  Steps,
  Collapse,
  CollapsePanel,
  Descriptions,
  DescriptionsItem,
  Image,
  MessageProvider,
  Progress,
  Result,
  Skeleton,
  SkeletonItem,
  Avatar,
  AvatarGroup,
  List,
  ListItem,
  ListItemMeta,
  Segmented,
  Affix,
  BackTop,
  Anchor,
  Carousel,
  CarouselItem,
  Timeline,
  TimelineItem,
  Statistic,
  StatisticCountdown,
  Watermark,
  QRCode,
  Tour,
  FloatButton,
  FloatButtonGroup,
  Scrollbar,
  Splitter,
  SplitterPanel,
  Mention,
  InputOTP,
  LoadingBar,
  LoadingBarProvider,
  Ellipsis,
  ColorPicker,
  Calendar,
  Comment,
  ButtonGroup,
  Flex,
  Container,
  ContainerHeader,
  ContainerAside,
  ContainerSider,
  ContainerMain,
  ContainerContent,
  ContainerFooter,
  PageHeader,
  Search,
  RangeInput,
  InputAdornment,
  DynamicInput,
  App,
  Marquee,
  NumberAnimation,
  StreamText,
  GridLayout,
  GridItem,
  Code,
  Capture,
  Copy,
  VirtualList,
  Markdown,
  Bubble,
  BubbleList,
  Conversations,
  ContextMenu,
  CheckCard,
  CheckCardGroup,
  InfiniteScroll,
  JsonViewer,
  Diff,
}

export { loadingBar, useLoadingBar } from './loading-bar'
export { Message, Notification, modalConfirm, createSpinService, spinServiceApi }
export { createSpinService as Loading }
export { useConfig } from './config-provider'
export { useApp } from './app'

export default {
  install,
  Button,
  Icon,
  Divider,
  Space,
  SpaceCompact,
  Row,
  Col,
  Layout,
  LayoutHeader,
  LayoutFooter,
  LayoutContent,
  LayoutSider,
  LayoutAside,
  Typography,
  Title,
  Text,
  Paragraph,
  Link,
  Tag,
  Badge,
  BadgeRibbon,
  Input,
  InputNumber,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioButton,
  RadioGroup,
  Switch,
  ConfigProvider,
  Form,
  FormItem,
  Select,
  Option,
  Cascader,
  DatePicker,
  TimePicker,
  Upload,
  ImgCrop,
  ImageCrop,
  AutoComplete,
  InputTag,
  Slider,
  Rate,
  TreeSelect,
  Transfer,
  Tooltip,
  Popover,
  Popconfirm,
  Dropdown,
  Modal: ModalWithConfirm,
  Drawer,
  Spin,
  Alert,
  Empty,
  Pagination,
  Table,
  Tree,
  Card,
  Tabs,
  TabPane,
  Menu,
  Breadcrumb,
  Steps,
  Collapse,
  CollapsePanel,
  Descriptions,
  DescriptionsItem,
  Image,
  MessageProvider,
  Message,
  Notification,
  Progress,
  Result,
  Skeleton,
  SkeletonItem,
  Avatar,
  AvatarGroup,
  List,
  ListItem,
  ListItemMeta,
  Segmented,
  Affix,
  BackTop,
  Anchor,
  Carousel,
  CarouselItem,
  Timeline,
  TimelineItem,
  Statistic,
  StatisticCountdown,
  Watermark,
  QRCode,
  Tour,
  FloatButton,
  FloatButtonGroup,
  Scrollbar,
  Splitter,
  SplitterPanel,
  Mention,
  InputOTP,
  LoadingBar,
  LoadingBarProvider,
  Ellipsis,
  ColorPicker,
  Calendar,
  Comment,
  ButtonGroup,
  Flex,
  Container,
  ContainerHeader,
  ContainerAside,
  ContainerSider,
  ContainerMain,
  ContainerContent,
  ContainerFooter,
  PageHeader,
  Search,
  RangeInput,
  InputAdornment,
  DynamicInput,
  App,
  Marquee,
  NumberAnimation,
  StreamText,
  GridLayout,
  GridItem,
  Code,
  Capture,
  Copy,
  VirtualList,
  Markdown,
  Bubble,
  BubbleList,
  Conversations,
  ContextMenu,
  CheckCard,
  CheckCardGroup,
  InfiniteScroll,
  JsonViewer,
  Diff,
}

export type * from 'yp-shared'