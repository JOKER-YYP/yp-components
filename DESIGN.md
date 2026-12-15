# YP Design Language

> 一份设计语言，三套实现（`yp-ui` / `yp-plus` / `yp-react`）。  
> 本文是视觉与交互的唯一宪法：AI 与人工实现组件、文档站、主题时必须遵守。  
> 与 `yp-tokens` 冲突时，**以本文为准**，再回写 token。

---

## 1. 产品与审美定位

| 维度 | 定义 |
|------|------|
| 产品 | 跨框架企业级组件库，安装心智对标 Element / Ant Design |
| 受众 | 中后台产品经理与前端；中文语境为主，控件密度优先 |
| 主职 | 让表单、表格、反馈在三端「看起来像同一套手」，可主题化、可无障碍 |
| 方向名 | **炭线蓝图（Charcoal Blueprint）** |

**一句话：** 冷静的工程蓝图感——炭黑字色、钢蓝主操作、青绿只作「焦点与校准」；靠描边与间距建立层级，不靠柔光卡片堆叠。

**刻意不做的：** 消费级营销站、游戏化、玻璃拟态、奶油衬线风、紫渐变 SaaS、酸绿暗黑极客风。

---

## 2. 设计原则

1. **边框先于阴影**  
   层级默认用 1px 描边与背景阶跃表达；阴影只给浮层（Dropdown / Modal / Tooltip），且低对比、短距离。

2. **密度服务于扫视**  
   默认控件高度 32px（md），字号 14px；紧凑但不窒息。间距走 4px 网格，宁可用空白，不叠装饰分割。

3. **状态比装饰重要**  
   hover / active / focus-visible / disabled / loading / error 必须一眼可辨；装饰性渐变、大光晕、弹跳动效禁止。

4. **三端零漂移**  
   同一语义 token、同一 class 前缀（`.yp-*`）、同一交互时序；框架只翻译 API，不发明第二套外观。

5. **主题可被业务接管**  
   业务只覆盖 CSS 变量即可换品牌色；组件内禁止写死 hex（除文档示例中的 token 定义表）。

6. **克制的记忆点**  
   只保留一个品牌识别：**主色钢蓝 + 焦点青绿描边**。其余全部退居工具角色。

---

## 3. 设计计划校验（相对「AI 默认稿」改了什么）

| 常见默认 | 本库选择 | 原因 |
|----------|----------|------|
| 奶油底 + 陶土橙 + 衬线大标题 | 冷灰纸面 + 钢蓝 + 无衬线 | 中后台工具，不是品牌杂志 |
| 统一大圆角卡片 + 软灰阴影 | 小圆角 + 描边为主 | 贴近 Element 密度，避免 SaaS 卡片盒 |
| Inter / 系统默认栈当个性 | 指定中西文无衬线配对 | 中文可读性与工程感 |
| 全大写 eyebrow、01/02 序号装饰 | 禁止 | 无序列信息时不得硬造序列感 |
| 每张卡片 fade-up | 仅浮层与反馈动效 | 操作反馈才配运动 |

---

## 4. 色彩

### 4.1 核心色板（6 色记牢）

| 名称 | Hex | 角色 |
|------|-----|------|
| Ink | `#141A22` | 主文字、强调图标 |
| Slate | `#5C6778` | 次级文字、占位、图标默認 |
| Paper | `#F4F6F8` | 页面浅底、表头、禁用底 |
| Line | `#E2E8F0` | 默认描边、分割 |
| Signal | `#1A66FF` | 主操作、链接、选中 |
| Calibrate | `#00A89D` | **仅** focus ring / 文档品牌点缀，不作大面积填充 |

### 4.2 语义色

| 语义 | 默认 | Hover | Active | 用途 |
|------|------|-------|--------|------|
| primary | `#1A66FF` | `#3D7FFF` | `#0F4FD1` | 主按钮、链接、选中态 |
| success | `#0F9F6E` | `#12B57C` | `#0B7F58` | 成功反馈 |
| warning | `#D97706` | `#F59E0B` | `#B45309` | 警告（偏琥珀，避免荧光黄） |
| danger | `#E11D48` | `#F43F5E` | `#BE123C` | 删除、错误 |
| info | `#0B7EA4` | `#0891B2` | `#0E7490` | 中性通知（非 Calibrate） |

### 4.3 表面与文字（Light）

| Token | 值 | 用途 |
|-------|-----|------|
| `--yp-color-bg` | `#FFFFFF` | 组件表面、弹层 |
| `--yp-color-bg-subtle` | `#F4F6F8` | 页面底、Zebra、表头 |
| `--yp-color-bg-disabled` | `#EEF2F6` | 禁用填充 |
| `--yp-color-text` | `#141A22` | 正文 |
| `--yp-color-text-secondary` | `#5C6778` | 辅助说明 |
| `--yp-color-text-placeholder` | `#8B95A5` | placeholder |
| `--yp-color-text-inverse` | `#FFFFFF` | 深底上的字 |
| `--yp-color-border` | `#E2E8F0` | 默认边框 |
| `--yp-color-border-strong` | `#CBD5E1` | 强调边框、分割加重 |

### 4.4 Dark（`data-theme="dark"`）

| Token | 值 |
|-------|-----|
| `--yp-color-bg` | `#0F141B` |
| `--yp-color-bg-subtle` | `#171D26` |
| `--yp-color-bg-disabled` | `#1C2430` |
| `--yp-color-text` | `rgba(255,255,255,0.88)` |
| `--yp-color-text-secondary` | `rgba(255,255,255,0.55)` |
| `--yp-color-border` | `#2A3444` |
| `--yp-color-border-strong` | `#3A4658` |
| primary 系 | 提亮一档（建议 `#3D7FFF` 作默认 primary），保证对比 ≥ 4.5:1 |

**规则：** 暗色只换语义表面与文字，不另做一套组件皮肤。禁止纯黑 `#000` 大底。

### 4.5 对比与使用边界

- 正文 / 图标按钮：对比度 ≥ 4.5:1  
- 大号标题（≥18px）：≥ 3:1  
- `Calibrate` 不用于大面积按钮底；主按钮永远是 `Signal`  
- 状态色只出现在：按钮 type、Tag、Alert、校验、Badge——禁止整页染色  

---

## 5. 字体

### 5.1 字体栈

```text
--yp-font-sans: "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
  "Noto Sans SC", "Helvetica Neue", Arial, sans-serif;
--yp-font-mono: "JetBrains Mono", "SF Mono", "Cascadia Code", Consolas, monospace;
```

- **界面与组件：** 只用 `sans`。不引入展示衬线。  
- **代码 / 文档 Demo 源码：** `mono`。  
- 文档站标题可略加重字重，但不换「营销展示字体」。

### 5.2 字号阶梯（组件默认用 md）

| Token | 字号 | 行高 | 场景 |
|-------|------|------|------|
| `--yp-font-size-xs` | 12px | 18px | 辅助、Badge 内文 |
| `--yp-font-size-sm` | 13px | 20px | 紧凑表单、表格次要 |
| `--yp-font-size-md` | 14px | 22px | **默认控件与正文** |
| `--yp-font-size-lg` | 16px | 24px | 大号控件、弹层标题 |
| `--yp-font-size-xl` | 20px | 28px | 页面标题 |
| `--yp-font-size-2xl` | 24px | 32px | 文档 H1 |

### 5.3 字重

| 权重 | 用途 |
|------|------|
| 400 | 正文、控件标签 |
| 500 | 表格表头、Tab 选中、小标题 |
| 600 | 弹层标题、文档 H2 |
| 700 | 极少：仅文档品牌名 |

**禁止：** 全大写英文标签作章节眉题；标题里单词语异色/斜体点缀。

---

## 6. 布局与间距

### 6.1 网格

- 基础单位 **4px**  
- 常用：4 / 8 / 12 / 16 / 24 / 32 / 48  

| Token | 值 |
|-------|-----|
| `--yp-space-1` | 4px |
| `--yp-space-2` | 8px |
| `--yp-space-3` | 12px |
| `--yp-space-4` | 16px |
| `--yp-space-5` | 20px |
| `--yp-space-6` | 24px |
| `--yp-space-8` | 32px |
| `--yp-space-12` | 48px |

### 6.2 控件尺寸

| Size | 高度 | 水平 padding | 字号 |
|------|------|--------------|------|
| sm | 24px | 8px | 12–13px |
| md | 32px | 15px | 14px |
| lg | 40px | 18px | 16px |

表单控件（Input / Select）与 Button **同阶等高**，并排才整齐。

### 6.3 圆角（偏锐，工程感）

| Token | 值 | 用途 |
|-------|-----|------|
| `--yp-radius-xs` | 2px |  Checkbox 内角、极小芯片 |
| `--yp-radius-sm` | 4px | **默认控件** |
| `--yp-radius-md` | 6px | 卡片、弹层 |
| `--yp-radius-lg` | 8px | 大容器、文档 Demo 框 |
| `--yp-radius-full` | 9999px | 仅头像 / 圆点，不用于主按钮 |

### 6.4 结构示意（组件页 / 后台页）

```text
┌──────────────────────────────────────────────┐
│ Header / 品牌名（左）        工具（右）        │
├──────────┬───────────────────────────────────┤
│ Nav      │ Title                             │
│          │ Intro（一行，次级色）               │
│          │ ┌─ Demo 预览 ───────────────────┐ │
│          │ │ 控件行（gap 12）               │ │
│          │ ├─ 工具条：框架 Tab | 复制/展开 ─┤ │
│          │ │ 源码（按需）                    │ │
│          │ └────────────────────────────────┘ │
│          │ API 表（满宽，左对齐）              │
└──────────┴───────────────────────────────────┘
```

对齐：内容区 **左对齐**；Demo 内控件水平排列、垂直居中；API 表满宽。

---

## 7. 描边、阴影、焦点

### 7.1 描边

- 默认：`1px solid var(--yp-color-border)`  
- 强调：`var(--yp-color-border-strong)`  
- 错误：`1px solid var(--yp-color-danger)`  

### 7.2 阴影（仅浮层）

| Token | 值 |
|-------|-----|
| `--yp-shadow-sm` | `0 1px 2px rgba(20,26,34,0.06)` |
| `--yp-shadow-md` | `0 4px 12px rgba(20,26,34,0.10)` |
| `--yp-shadow-lg` | `0 12px 28px rgba(20,26,34,0.14)` |

静态 Card **默认无阴影**，只要边框；Modal / Popover / Dropdown 用 md–lg。

### 7.3 焦点

```css
outline: 2px solid var(--yp-color-calibrate, #00A89D);
outline-offset: 2px;
```

- 只用 `:focus-visible`，禁止 `:focus` 常驻粗框  
- 键盘可达；鼠标点击不留丑陋外框  

---

## 8. 动效

| Token | 值 |
|-------|-----|
| `--yp-duration-fast` | 120ms |
| `--yp-duration-base` | 180ms |
| `--yp-duration-slow` | 240ms |
| `--yp-ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--yp-ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` |

**允许：** `opacity`、`transform`（及颜色/边框色过渡）。  
**禁止：** `transition: all`、bounce/spring、大面积进场 cascade、装饰性无限动画（loading 除外）。  

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

浮层入场：opacity + translateY(4px) → 0，`duration-base` + `ease-out`。

---

## 9. 图标与插图

- 线性图标，2px 视觉字重，与 14px 文字光学对齐  
- 图标按钮最小点击区 32×32  
- 禁止用 emoji 充当系统图标  
- 空状态：一句说明 + 一个主操作，不配插画墙  

---

## 10. 组件视觉规范

### 10.1 Button

| 项 | 规范 |
|----|------|
| theme / type | `default` / `primary` / `success` / `warning` / `danger` / `info`（另支持 Element 语法糖 text/link/dashed） |
| variant | `base` / `outline` / `dashed` / `text` / `link` / `plain` / `filled` / `quaternary` |
| 布尔语法糖 | `plain` / `text` / `link` / `dashed` / `round` / `circle` / `danger` / `secondary` / `quaternary` / `strong` / `bg` |
| 其它 | `color` 自定义色、`bordered`、`tag`/`href`、`iconPlacement`、`autoInsertSpace`、`focusable`/`keyboard` |
| shape | `rectangle` / `square` / `round` / `circle` |
| 尺寸 | sm 24 / md 32 / lg 40 |
| 圆角 | 默认 `radius-sm`（4px）；`round`/`circle` 用 full |
| default + base | 浅灰填充；hover 略加深 |
| primary 等实心 | 白字；hover/active 走语义色阶 |
| outline / dashed / text | 透明底 + 语义描边/字色；text 无边框，hover `#1A66FF0F` |
| ghost | 透明底，用于有色背景 |
| disabled | 底 `bg-disabled`，字 secondary，cursor not-allowed，不触发事件 |
| loading | 内嵌 spinner（currentColor），**锁宽**防抖；pointer-events: none |
| block | `width: 100%` |
| 插槽 | `icon` / default / `suffix`（React：`icon` / `children` / `suffix`） |

### 10.2 Input / Select（约定，待实现时遵守）

- 高度与 Button 同阶  
- 默认边框 Line；hover → border-strong；focus → primary 边框 + Calibrate focus-visible  
- error：danger 边框 + 下方 12px 错误文案  
- 禁止去掉浏览器自动填充与粘贴能力  

### 10.3 Form

- Label 在上或左，字重 400–500，颜色 text  
- 控件间距纵向 16–24px  
- 校验文案不抢主按钮视线：12px danger  

### 10.4 Table

- 表头：`bg-subtle` + 字重 500  
- 行高舒适：单元格上下 padding 10–12px  
- 横线分割，不用竖线密网  
- 操作列右对齐  

### 10.5 Card（若需要）

- 白底 + 1px Line + radius-md  
- padding 16–24  
- **默认无阴影、无 hover 抬升**（避免卡片戏）  

### 10.6 Modal / Dialog

- 遮罩：`rgba(15,20,27,0.45)`  
- 面板：白底、radius-md、shadow-lg、最大宽度分层（sm/md/lg）  
- 必须：Esc 关闭、焦点陷阱、打开时焦点移入、关闭回位  
- 页脚主按钮在右（中文中后台惯例）  

### 10.7 Message / Notification

- 顶入或右上；左边 3px 语义色条（非粗色块）  
- 可自动关闭；hover 暂停计时  

### 10.8 Tooltip

- Ink 底 / 反白字；padding 6×10；radius-xs  
- 延迟出现 200ms，离开立即关  
- 不抢焦点，不进 Tab 序  

### 10.9 Tag / Badge

- 高度 20–22px；浅语义底 + 深语义字  
- 圆角 sm；可关闭时关闭图标 ≥ 16 点击扩展  

---

## 11. 文案语气

- 句式：**动词开头、说清结果**——「保存」「删除」「提交中…」  
- 错误：**发生了什么 + 怎么处理**——「名称不能为空」「网络中断，请重试」  
- 不卖萌、不道歉堆砌（「哎呀抱歉哦」禁止）  
- 空状态是邀请：「暂无数据」+「新建」  
- 中英混排：中文案为主；组件 API 名保持英文  

---

## 12. 文档站（演示官网）视觉

对标 Element 信息结构，套用本语言而非复制 Element 蓝：

- 背景 Paper，内容区白底 Demo 框 + Line 边框  
- 品牌名 **YP UI** 用 Ink + 字重 600；不必巨大英雄区  
- Demo 工具条：框架 Tab（Vue3 / Vue2 / React）选中态 = Signal 字色 + 白底 pill  
- 左侧导航选中：浅 `Signal` soft 底（`#1A66FF14`）+ Signal 字  
- 代码区：Paper 更深一档底，mono 13px  

---

## 13. 无障碍与质量底线

- 语义 HTML：`button` / `a` / 表单标签正确关联  
- 图标按钮必须有 `aria-label`  
- 动画尊重 `prefers-reduced-motion`  
- 颜色不作为唯一信息通道（错误需文案）  
- 键盘：Tab / Enter / Space / Esc 行为符合组件类型  
- 触控目标：可点控件短边 ≥ 24px，推荐 32px  

---

## 14. 禁止清单 / 推荐清单

### 禁止

- 紫色或紫靛渐变主题底  
- 奶油纸 + 陶土橙点缀组合  
- 大圆角（≥12px）用于默认按钮  
- 多层阴影、霓虹 glow、玻璃模糊当常规皮肤  
- `transition: all`、弹跳动效、无意义无限闪烁  
- 全大写 eyebrow、装饰性 01/02 序号  
- 组件内硬编码 hex / px 字号（token 定义处除外）  
- 三端各自发明颜色或圆角  

### 推荐

- 描边 + 背景阶跃表达层级  
- 用字重与间距，而不是盒子，建立标题层级  
- 状态色点到为止  
- loading 锁宽、disabled 不发事件  
- 文档 Demo 三端源码并列，实时预览以 Vue3（`yp-plus`）为准  

---

## 15. Token 命名约定

统一前缀 `--yp-`：

```text
--yp-color-{role}
--yp-font-size-{step}
--yp-space-{n}
--yp-radius-{step}
--yp-control-height-{sm|md|lg}
--yp-shadow-{sm|md|lg}
--yp-duration-{fast|base|slow}
--yp-ease-{out|standard}
```

组件 class：`.yp-{component}`、`.yp-{component}--{variant}`、`.yp-{component}__{element}`。

---

## 16. 落地与迁移

当前仓库 `yp-tokens` 仍残留 Ant 系 `#1677ff` 等值时：

1. 以本文色板与尺寸回写 `yp-tokens` / `yp-theme`  
2. 再重建 `yp-ui` / `yp-plus` / `yp-react`  
3. 文档站 CSS 变量与 VitePress brand 色对齐 `Signal` / `Calibrate`  

**验收口令：** 同一页面截图，去掉框架运行时差异后，三端控件应对齐到像素级（允许抗锯齿误差）。

---

## 17. 给实现者的一句话

> 画的是蓝图，不是海报：炭线清楚、钢蓝行动、青绿校准；少阴影、小圆角、同密度；三框架共一皮。
`)