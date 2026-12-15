import type { ApiRow } from "../button/api";

export const calendarPropRows: ApiRow[] = [
  {
    name: "value / modelValue / defaultValue",
    type: "Date | string | number | Array",
    defaultValue: "—",
    description: "选中值；支持 v-model；可用时间戳",
    version: "0.1.0",
  },
  {
    name: "mode",
    type: "month | year",
    defaultValue: "month",
    description: "展示维度",
    version: "0.2.0",
  },
  {
    name: "theme / fullscreen",
    type: "full | card / boolean",
    defaultValue: "full",
    description: "风格",
    version: "0.2.0",
  },
  {
    name: "firstDayOfWeek",
    type: "0-6 | 1-7",
    defaultValue: "1",
    description: "周起始，0/7=周日",
    version: "0.2.0",
  },
  {
    name: "fillWithZero",
    type: "boolean",
    defaultValue: "true",
    description: "日期补零",
    version: "0.2.0",
  },
  {
    name: "showWeekend / isShowWeekendDefault",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示周末列",
    version: "0.2.0",
  },
  {
    name: "showWeek",
    type: "boolean",
    defaultValue: "false",
    description: "显示周序号",
    version: "0.2.0",
  },
  {
    name: "controllerConfig",
    type: "boolean | CalendarController",
    defaultValue: "true",
    description: "右上角控制器；false 隐藏",
    version: "0.2.0",
  },
  {
    name: "controllerType",
    type: "select | button",
    defaultValue: "select",
    description: "年月切换：下拉（默认，或按钮翻页",
    version: "0.2.0",
  },
  {
    name: "year / month",
    type: "number | string",
    defaultValue: "—",
    description: "受控面板年月（month 从 1 起）",
    version: "0.2.0",
  },
  {
    name: "range / validRange",
    type: "[start, end]",
    defaultValue: "—",
    description: "可选范围",
    version: "0.2.0",
  },
  {
    name: "multiple",
    type: "boolean",
    defaultValue: "false",
    description: "多选",
    version: "0.2.0",
  },
  {
    name: "week",
    type: "string[]",
    defaultValue: "日…六",
    description: "自定义星期文案（自周日始）",
    version: "0.2.0",
  },
  {
    name: "disabledDate / isDateDisabled",
    type: "(date) => boolean",
    defaultValue: "—",
    description: "禁用日期",
    version: "0.2.0",
  },
  {
    name: "format",
    type: "string",
    defaultValue: "YYYY-MM-DD",
    description: "格式化",
    version: "0.2.0",
  },
  {
    name: "showLunar",
    type: "boolean",
    defaultValue: "false",
    description: "自动标注农历（本地计算，约 1900–2100）",
    version: "0.2.0",
  },
  {
    name: "showHoliday",
    type: "boolean",
    defaultValue: "false",
    description:
      "自动标注节假日与二十四节气（公历/农历节日优先，其次节气；清明显示为清明节）",
    version: "0.2.0",
  },
];

export const calendarEventRows: ApiRow[] = [
  {
    name: "update:modelValue / change",
    type: "(value) => void",
    defaultValue: "—",
    description: "选中变化",
    version: "0.2.0",
  },
  {
    name: "select",
    type: "(date, info?) => void",
    defaultValue: "—",
    description: "点击选择",
    version: "0.1.0",
  },
  {
    name: "panel-change / month-change",
    type: "(date, mode) / ({month,year})",
    defaultValue: "—",
    description: "面板切换",
    version: "0.2.0",
  },
  {
    name: "cell-click / cell-double-click / cell-right-click",
    type: "({ cell, e }) => void",
    defaultValue: "—",
    description: "单元格交互",
    version: "0.2.0",
  },
];

export const calendarSlotRows: ApiRow[] = [
  {
    name: "header / head",
    type: "slot({ year, month, date })",
    defaultValue: "—",
    description: "头部左侧",
    version: "0.2.0",
  },
  {
    name: "cell / date-cell / default",
    type: "slot",
    defaultValue: "—",
    description: "单元格",
    version: "0.2.0",
  },
  {
    name: "cellAppend",
    type: "slot({ cell, date })",
    defaultValue: "—",
    description: "单元格追加内容",
    version: "0.2.0",
  },
];
