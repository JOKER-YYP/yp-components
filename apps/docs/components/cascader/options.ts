export const regionOptions = [
  {
    value: "zhejiang",
    label: "浙江",
    children: [
      {
        value: "hangzhou",
        label: "杭州",
        children: [
          { value: "xihu", label: "西湖" },
          { value: "yuhang", label: "余杭" },
        ],
      },
      {
        value: "ningbo",
        label: "宁波",
        children: [
          { value: "haishu", label: "海曙" },
          { value: "jiangbei", label: "江北" },
        ],
      },
    ],
  },
  {
    value: "jiangsu",
    label: "江苏",
    children: [
      {
        value: "nanjing",
        label: "南京",
        children: [
          { value: "xuanwu", label: "玄武" },
          { value: "qinhuai", label: "秦淮", disabled: true },
        ],
      },
      {
        value: "suzhou",
        label: "苏州",
        children: [
          { value: "gusu", label: "姑苏" },
          { value: "wuzhong", label: "吴中" },
        ],
      },
    ],
  },
];

export const customFieldOptions = [
  {
    whateverValue: "zhejiang",
    whateverLabel: "浙江",
    whateverChildren: [
      {
        whateverValue: "hangzhou",
        whateverLabel: "杭州",
        whateverChildren: [
          { whateverValue: "xihu", whateverLabel: "西湖" },
          { whateverValue: "yuhang", whateverLabel: "余杭" },
        ],
      },
    ],
  },
];
