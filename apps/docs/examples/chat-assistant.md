# AI 对话（应用示例）

用 **yp-plus** 拼装的深色 AI 工作台示例（布局参照 WorkBuddy）：侧栏导航、欢迎态居中输入、分类标签与推荐问题、会话列表与对话区均可交互，数据为本地模拟。

## 是否还缺组件？

| 能力 | 说明 |
| --- | --- |
| 布局 / 输入 / 抽屉 / 滚动 / 空状态 / 加载 | 已用 `Button`、`Input`、`Drawer`、`Scrollbar`、`Empty`、`Spin`、`Select`、`Avatar` 等 |
| 专用 Chat / MessageList | 无独立组件，示例用轻量样式实现气泡；也可结合 `Comment` 扩展 |
| Markdown / 代码块渲染 | 助手消息为纯文本；接 API 后可叠加 `Code` 或 Markdown 渲染 |
| 流式吐字 | 使用 `StreamText`；`content` 追加时自动续打，见组件文档 |

点击主区底部 **「查看示例源码」** 可在抽屉中复制完整 `ChatAssistantApp.vue`（样式均在演示文件内，用 `:deep` 覆盖组件默认外观）。

<script setup>
import ChatAssistantApp from './chat-assistant/ChatAssistantApp.vue'
</script>

<ChatAssistantApp />