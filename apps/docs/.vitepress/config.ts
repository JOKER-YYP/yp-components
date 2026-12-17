import { defineConfig } from 'vitepress'
import { resolve } from 'node:path'

export default defineConfig({
  title: 'YP UI',
  description: '跨框架组件库文档：yp-ui / yp-plus / yp-react',
  lang: 'zh-CN',
  lastUpdated: true,
  cleanUrls: true,
  themeConfig: {
    logo: undefined,
    siteTitle: 'YP UI',
    nav: [
      { text: '指南', link: '/guide/installation' },
      { text: '组件', link: '/component/button' },
      { text: '应用示例', link: '/examples/chat-assistant' },
      {
        text: '资源',
        items: [
          { text: 'yp-ui (Vue2)', link: '/guide/installation#yp-ui-vue-2' },
          { text: 'yp-plus (Vue3)', link: '/guide/installation#yp-plus-vue-3' },
          { text: 'yp-react (React)', link: '/guide/installation#yp-react-react' },
        ],
      },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '安装', link: '/guide/installation' },
            { text: '快速开始', link: '/guide/quickstart' },
            { text: 'Locale 国际化', link: '/guide/locale' },
          ],
        },
      ],
      '/examples/': [
        {
          text: '应用示例',
          items: [
            { text: 'AI 对话', link: '/examples/chat-assistant' },
          ],
        },
      ],
      '/component/': [
        {
          text: 'Basic 基础',
          items: [
            { text: 'Button 按钮', link: '/component/button' },
            { text: 'Icon 图标', link: '/component/icon' },
            { text: 'Divider 分割线', link: '/component/divider' },
            { text: 'Space 间距', link: '/component/space' },
            { text: 'Flex 弹性布局', link: '/component/flex' },
            { text: 'Grid 栅格', link: '/component/grid' },
            { text: 'Layout 布局', link: '/component/layout' },
            { text: 'Typography 排版', link: '/component/typography' },
            { text: 'Tag 标签', link: '/component/tag' },
            { text: 'Badge 徽标', link: '/component/badge' },
          ],
        },
        {
          text: 'Form 表单',
          items: [
            { text: 'Input 输入框', link: '/component/input' },
            { text: 'InputNumber 数字输入', link: '/component/input-number' },
            { text: 'Checkbox 多选框', link: '/component/checkbox' },
            { text: 'Radio 单选框', link: '/component/radio' },
            { text: 'Switch 开关', link: '/component/switch' },
            { text: 'Form 表单', link: '/component/form' },
            { text: 'Select 选择器', link: '/component/select' },
            { text: 'Cascader 级联选择', link: '/component/cascader' },
            { text: 'DatePicker 日期选择', link: '/component/date-picker' },
            { text: 'TimePicker 时间选择', link: '/component/time-picker' },
            { text: 'Upload 上传', link: '/component/upload' },
            { text: 'ImageCrop 图片裁切', link: '/component/image-crop' },
            { text: 'AutoComplete 自动完成', link: '/component/auto-complete' },
            { text: 'InputTag 标签输入', link: '/component/input-tag' },
            { text: 'Slider 滑块', link: '/component/slider' },
            { text: 'Rate 评分', link: '/component/rate' },
            { text: 'TreeSelect 树选择', link: '/component/tree-select' },
            { text: 'Transfer 穿梭框', link: '/component/transfer' },
            { text: 'Mention 提及', link: '/component/mention' },
            { text: 'InputOTP 验证码输入', link: '/component/input-otp' },
            { text: 'ColorPicker 颜色选择', link: '/component/color-picker' },
            { text: 'Search 搜索框', link: '/component/search' },
            { text: 'RangeInput 范围输入', link: '/component/range-input' },
            { text: 'InputAdornment 输入装饰', link: '/component/input-adornment' },
            { text: 'DynamicInput 动态输入', link: '/component/dynamic-input' },
          ],
        },
        {
          text: 'Feedback 反馈',
          items: [
            { text: 'Tooltip 文字提示', link: '/component/tooltip' },
            { text: 'Popover 气泡卡片', link: '/component/popover' },
            { text: 'Popconfirm 气泡确认框', link: '/component/popconfirm' },
            { text: 'Dropdown 下拉菜单', link: '/component/dropdown' },
            { text: 'Modal 对话框', link: '/component/modal' },
            { text: 'Drawer 抽屉', link: '/component/drawer' },
            { text: 'Message 全局提示', link: '/component/message' },
            { text: 'Notification 通知提醒框', link: '/component/notification' },
            { text: 'Spin 加载中', link: '/component/spin' },
            { text: 'Alert 警告提示', link: '/component/alert' },
            { text: 'Empty 空状态', link: '/component/empty' },
            { text: 'Pagination 分页', link: '/component/pagination' },
            { text: 'Progress 进度条', link: '/component/progress' },
            { text: 'Result 结果', link: '/component/result' },
            { text: 'Skeleton 骨架屏', link: '/component/skeleton' },
            { text: 'LoadingBar 顶栏加载', link: '/component/loading-bar' },
          ],
        },
        {
          text: 'Data 数据展示',
          items: [
            { text: 'Table 表格', link: '/component/table' },
            { text: 'Tree 树形控件', link: '/component/tree' },
            { text: 'Card 卡片', link: '/component/card' },
            { text: 'Tabs 标签页', link: '/component/tabs' },
            { text: 'Menu 导航菜单', link: '/component/menu' },
            { text: 'Breadcrumb 面包屑', link: '/component/breadcrumb' },
            { text: 'Steps 步骤条', link: '/component/steps' },
            { text: 'Collapse 折叠面板', link: '/component/collapse' },
            { text: 'Descriptions 描述列表', link: '/component/descriptions' },
            { text: 'Image 图片', link: '/component/image' },
            { text: 'List 列表', link: '/component/list' },
            { text: 'Statistic 统计数值', link: '/component/statistic' },
            { text: 'Timeline 时间线', link: '/component/timeline' },
            { text: 'Calendar 日历', link: '/component/calendar' },
            { text: 'Carousel 走马灯', link: '/component/carousel' },
            { text: 'QRCode 二维码', link: '/component/qrcode' },
            { text: 'Watermark 水印', link: '/component/watermark' },
            { text: 'Ellipsis 文本省略', link: '/component/ellipsis' },
            { text: 'Comment 评论', link: '/component/comment' },
            { text: 'Avatar 头像', link: '/component/avatar' },
          ],
        },
        {
          text: 'Navigation 导航',
          items: [
            { text: 'Segmented 分段控制器', link: '/component/segmented' },
            { text: 'Affix 固钉', link: '/component/affix' },
            { text: 'BackTop 回到顶部', link: '/component/back-top' },
            { text: 'Anchor 锚点', link: '/component/anchor' },
            { text: 'FloatButton 悬浮按钮', link: '/component/float-button' },
          ],
        },
        {
          text: 'Layout 布局扩展',
          items: [
            { text: 'Scrollbar 滚动条', link: '/component/scrollbar' },
            { text: 'Splitter 分隔面板', link: '/component/splitter' },
            { text: 'Container 布局容器', link: '/component/container' },
            { text: 'PageHeader 页头', link: '/component/page-header' },
            { text: 'GridLayout 栅格布局', link: '/component/grid-layout' },
            { text: 'Capture 长图容器', link: '/component/capture' },
          ],
        },
        {
          text: 'AI 对话',
          items: [
            { text: 'Bubble 对话气泡', link: '/component/bubble' },
            { text: 'Conversations 会话列表', link: '/component/conversations' },
            { text: 'Markdown', link: '/component/markdown' },
            { text: 'StreamText 流式吐字', link: '/component/stream-text' },
            { text: 'Copy 一键复制', link: '/component/copy' },
            { text: 'VirtualList 虚拟列表', link: '/component/virtual-list' },
          ],
        },
        {
          text: '中后台',
          items: [
            { text: 'ContextMenu 右键菜单', link: '/component/context-menu' },
            { text: 'CheckCard 可选卡片', link: '/component/check-card' },
            { text: 'InfiniteScroll 触底加载', link: '/component/infinite-scroll' },
            { text: 'JsonViewer JSON 查看', link: '/component/json-viewer' },
            { text: 'Diff 文本对比', link: '/component/diff' },
          ],
        },
        {
          text: 'Other 其他',
          items: [
            { text: 'Tour 漫游引导', link: '/component/tour' },
            { text: 'Marquee 跑马灯', link: '/component/marquee' },
            { text: 'NumberAnimation 数字动画', link: '/component/number-animation' },
            { text: 'Code 代码展示', link: '/component/code' },
            { text: 'App 应用根节点', link: '/component/app' },
          ],
        },
        {
          text: 'Config 配置',
          items: [{ text: 'ConfigProvider 全局配置', link: '/component/config-provider' }],
        },
      ],
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    socialLinks: [],
    search: {
      provider: 'local',
    },
    footer: {
      message: 'YP UI · 对标 Element / Ant Design 的跨框架组件库',
      copyright: 'MIT License',
    },
  },
  vite: {
    resolve: {
      alias: {
        '@docs': resolve(__dirname, '..'),
        // config 在 apps/docs/.vitepress → 需上溯三级到仓库根
        'yp-shared': resolve(__dirname, '../../../packages/yp-shared/src/index.ts'),
        // Menu / GridLayout 等走源码 HMR；完整样式在 theme dist
        'yp-plus': resolve(__dirname, '../../../packages/yp-plus/src/index.ts'),
        'yp-theme/index.css': resolve(
          __dirname,
          '../../../packages/yp-theme/dist/index.css',
        ),
      },
    },
    server: {
      port: 5170,
      fs: {
        allow: [resolve(__dirname, '../../..')],
      },
    },
  },
})
