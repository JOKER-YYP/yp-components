export const basicTreeData = [
  {
    key: "0",
    label: "一级 1",
    children: [
      {
        key: "0-0",
        label: "二级 1-1",
        children: [
          { key: "0-0-0", label: "三级 1-1-1" },
          { key: "0-0-1", label: "三级 1-1-2" },
        ],
      },
    ],
  },
  {
    key: "1",
    label: "一级 2",
    children: [
      { key: "1-0", label: "二级 2-1" },
      { key: "1-1", label: "二级 2-2", disabled: true },
    ],
  },
  {
    key: "2",
    label: "一级 3",
    children: [{ key: "2-0", label: "二级 3-1" }],
  },
];

export const fieldTreeData = [
  {
    id: "dept",
    name: "研发中心",
    nodes: [
      { id: "fe", name: "前端" },
      { id: "be", name: "后端", nodes: [{ id: "api", name: "接口组" }] },
    ],
  },
];
