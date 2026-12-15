import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: 'Name', key: 'name', dataIndex: 'name' }, { title: 'Age', key: 'age', dataIndex: 'age', width: 100 }, { title: 'Address', key: 'address', dataIndex: 'address' },
]
const data = [ { key: 0, name: 'Tom', age: 24, address: 'New York No. 1 Lake Park' }, { key: 1, name: 'Jerry', age: 25, address: 'London No. 1 Lake Park' }, { key: 2, name: 'Spike', age: 26, address: 'Sydney No. 1 Lake Park' }, { key: 3, name: 'Tyke', age: 22, address: 'Tokyo No. 1 Lake Park' },
]
</script>

<template><YpTable :columns="columns" :data="data" /></template>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: 'Name', key: 'name', dataIndex: 'name' }, { title: 'Age', key: 'age', dataIndex: 'age', width: 100 }, { title: 'Address', key: 'address', dataIndex: 'address' },
]
const data = [ { key: 0, name: 'Tom', age: 24, address: 'New York No. 1 Lake Park' }, { key: 1, name: 'Jerry', age: 25, address: 'London No. 1 Lake Park' }, { key: 2, name: 'Spike', age: 26, address: 'Sydney No. 1 Lake Park' }, { key: 3, name: 'Tyke', age: 22, address: 'Tokyo No. 1 Lake Park' },
]
</script>

<template><yp-table :columns="columns" :data="data" /></template>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: 'Name', key: 'name', dataIndex: 'name' }, { title: 'Age', key: 'age', dataIndex: 'age', width: 100 }, { title: 'Address', key: 'address', dataIndex: 'address' },
  ]
const data = [ { key: 0, name: 'Tom', age: 24, address: 'New York No. 1 Lake Park' }, { key: 1, name: 'Jerry', age: 25, address: 'London No. 1 Lake Park' }, { key: 2, name: 'Spike', age: 26, address: 'Sydney No. 1 Lake Park' }, { key: 3, name: 'Tyke', age: 22, address: 'Tokyo No. 1 Lake Park' },
  ]
  return (
    <>
      <Table columns={columns} data={data} />
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: 'Name', key: 'name', dataIndex: 'name' }, { title: 'Age', key: 'age', dataIndex: 'age', width: 100 }, { title: 'Address', key: 'address', dataIndex: 'address' }, ]
const data = [ { key: 0, name: 'Tom', age: 24, address: 'New York No. 1 Lake Park' }, { key: 1, name: 'Jerry', age: 25, address: 'London No. 1 Lake Park' }, { key: 2, name: 'Spike', age: 26, address: 'Sydney No. 1 Lake Park' }, ]
</script>

<template>
  <div class="size-stack">
    <section>
      <div class="size-label">small</div>
      <YpTable :columns="columns" :data="data" size="small" />
    </section>
    <section>
      <div class="size-label">medium（默认）</div>
      <YpTable :columns="columns" :data="data" size="medium" />
    </section>
    <section>
      <div class="size-label">large</div>
      <YpTable :columns="columns" :data="data" size="large" />
    </section>
  </div>
</template>

<style scoped>
.size-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.size-label {
  margin-bottom: 8px;
  color: rgb(118, 124, 130);
  font-size: 14px;
  line-height: 1.6;
}
</style>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: 'Name', key: 'name', dataIndex: 'name' }, { title: 'Age', key: 'age', dataIndex: 'age', width: 100 }, { title: 'Address', key: 'address', dataIndex: 'address' }, ]
const data = [ { key: 0, name: 'Tom', age: 24, address: 'New York No. 1 Lake Park' }, { key: 1, name: 'Jerry', age: 25, address: 'London No. 1 Lake Park' }, { key: 2, name: 'Spike', age: 26, address: 'Sydney No. 1 Lake Park' }, ]
</script>

<template>
  <div class="size-stack">
    <section>
      <div class="size-label">small</div>
      <yp-table :columns="columns" :data="data" size="small" />
    </section>
    <section>
      <div class="size-label">medium（默认）</div>
      <yp-table :columns="columns" :data="data" size="medium" />
    </section>
    <section>
      <div class="size-label">large</div>
      <yp-table :columns="columns" :data="data" size="large" />
    </section>
  </div>
</template>

<style scoped>
.size-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.size-label {
  margin-bottom: 8px;
  color: rgb(118, 124, 130);
  font-size: 14px;
  line-height: 1.6;
}
</style>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: 'Name', key: 'name', dataIndex: 'name' }, { title: 'Age', key: 'age', dataIndex: 'age', width: 100 }, { title: 'Address', key: 'address', dataIndex: 'address' }, ]
const data = [ { key: 0, name: 'Tom', age: 24, address: 'New York No. 1 Lake Park' }, { key: 1, name: 'Jerry', age: 25, address: 'London No. 1 Lake Park' }, { key: 2, name: 'Spike', age: 26, address: 'Sydney No. 1 Lake Park' }, ]
  return (
    <>
      <div className="size-stack">
          <section>
            <div className="size-label">small</div>
            <Table columns={columns} data={data} size="small" />
          </section>
          <section>
            <div className="size-label">medium（默认）</div>
            <Table columns={columns} data={data} size="medium" />
          </section>
          <section>
            <div className="size-label">large</div>
            <Table columns={columns} data={data} size="large" />
          </section>
        </div>
    </>
  )
}`,
};
export const stripeCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { label: 'Date', prop: 'date', width: 150 }, { label: 'Name', prop: 'name', width: 120 }, { label: 'Address', prop: 'address' }, ]
const data = [ { key: '1', date: '2016-05-03', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '2', date: '2016-05-02', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '3', date: '2016-05-04', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '4', date: '2016-05-01', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, ]
</script>

<template>
  <div class="demo-stack">
    <YpTable :columns="columns" :data="data" stripe />
    <YpTable :columns="columns" :data="data" border />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { label: 'Date', prop: 'date', width: 150 }, { label: 'Name', prop: 'name', width: 120 }, { label: 'Address', prop: 'address' }, ]
const data = [ { key: '1', date: '2016-05-03', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '2', date: '2016-05-02', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '3', date: '2016-05-04', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '4', date: '2016-05-01', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, ]
</script>

<template>
  <div class="demo-stack">
    <yp-table :columns="columns" :data="data" stripe />
    <yp-table :columns="columns" :data="data" border />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { label: 'Date', prop: 'date', width: 150 }, { label: 'Name', prop: 'name', width: 120 }, { label: 'Address', prop: 'address' }, ]
const data = [ { key: '1', date: '2016-05-03', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '2', date: '2016-05-02', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '3', date: '2016-05-04', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '4', date: '2016-05-01', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, ]
  return (
    <>
      <div className="demo-stack">
          <Table columns={columns} data={data} stripe />
          <Table columns={columns} data={data} border />
        </div>
    </>
  )
}`,
};
export const sortSelectCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { type: 'index', title: '#', width: 56 }, { title: 'Name', dataIndex: 'name', sortable: true }, { title: 'Score', dataIndex: 'score', sorter: 'default', align: 'right', width: 120 }, { title: 'Address', dataIndex: 'address', ellipsis: true }, ]
const data = [ { key: '1', name: 'Tom', score: 90, address: 'No. 189, Grove St, Los Angeles' }, { key: '2', name: 'Jerry', score: 75, address: 'No. 189, Grove St, Los Angeles' }, { key: '3', name: 'Spike', score: 88, address: 'No. 189, Grove St, Los Angeles' }, ]
const selected = ref<Array<string | number>>([])
function onSelectChange(keys: Array<string | number>) { selected.value = keys }
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    :row-selection="{ selectedRowKeys: selected, onChange: onSelectChange }"
  />
  <p class="hint">已选：{{ selected.join(", ") || "无" }}</p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { type: 'index', title: '#', width: 56 }, { title: 'Name', dataIndex: 'name', sortable: true }, { title: 'Score', dataIndex: 'score', sorter: 'default', align: 'right', width: 120 }, { title: 'Address', dataIndex: 'address', ellipsis: true }, ]
const data = [ { key: '1', name: 'Tom', score: 90, address: 'No. 189, Grove St, Los Angeles' }, { key: '2', name: 'Jerry', score: 75, address: 'No. 189, Grove St, Los Angeles' }, { key: '3', name: 'Spike', score: 88, address: 'No. 189, Grove St, Los Angeles' }, ]
const selected = ref<Array<string | number>>([])
function onSelectChange(keys: Array<string | number>) { selected.value = keys }
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    :row-selection="{ selectedRowKeys: selected, onChange: onSelectChange }"
  />
  <p class="hint">已选：{{ selected.join(", ") || "无" }}</p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { type: 'index', title: '#', width: 56 }, { title: 'Name', dataIndex: 'name', sortable: true }, { title: 'Score', dataIndex: 'score', sorter: 'default', align: 'right', width: 120 }, { title: 'Address', dataIndex: 'address', ellipsis: true }, ]
const data = [ { key: '1', name: 'Tom', score: 90, address: 'No. 189, Grove St, Los Angeles' }, { key: '2', name: 'Jerry', score: 75, address: 'No. 189, Grove St, Los Angeles' }, { key: '3', name: 'Spike', score: 88, address: 'No. 189, Grove St, Los Angeles' }, ]
const selected = ref<Array<string | number>>([])
function onSelectChange(keys: Array<string | number>) { selected.value = keys }
return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          rowSelection={{ selectedRowKeys: selected, onChange: onSelectChange }} />
        <p className="hint">已选：{{ selected.join(", ") || "无" }}</p>
    </>
  )
}`,
};
export const filterCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: 'Name', dataIndex: 'name', filters: [ { text: 'Tom', value: 'Tom' }, { text: 'Jerry', value: 'Jerry' }, ], filterMethod: (value: string | number | boolean, row: Record<string, unknown>) => row.name === value, }, { title: 'City', dataIndex: 'city', filters: [ { text: 'LA', value: 'LA' }, { text: 'NY', value: 'NY' }, { text: 'SF', value: 'SF' }, ], }, { title: 'Score', dataIndex: 'score', align: 'right', width: 100 }, ]
const data = [ { key: '1', name: 'Tom', city: 'LA', score: 90 }, { key: '2', name: 'Jerry', city: 'NY', score: 75 }, { key: '3', name: 'Tom', city: 'SF', score: 88 }, { key: '4', name: 'Spike', city: 'LA', score: 82 }, ]
</script>

<template><YpTable :columns="columns" :data-source="data" /></template>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: 'Name', dataIndex: 'name', filters: [ { text: 'Tom', value: 'Tom' }, { text: 'Jerry', value: 'Jerry' }, ], filterMethod: (value: string | number | boolean, row: Record<string, unknown>) => row.name === value, }, { title: 'City', dataIndex: 'city', filters: [ { text: 'LA', value: 'LA' }, { text: 'NY', value: 'NY' }, { text: 'SF', value: 'SF' }, ], }, { title: 'Score', dataIndex: 'score', align: 'right', width: 100 }, ]
const data = [ { key: '1', name: 'Tom', city: 'LA', score: 90 }, { key: '2', name: 'Jerry', city: 'NY', score: 75 }, { key: '3', name: 'Tom', city: 'SF', score: 88 }, { key: '4', name: 'Spike', city: 'LA', score: 82 }, ]
</script>

<template><yp-table :columns="columns" :data-source="data" /></template>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: 'Name', dataIndex: 'name', filters: [ { text: 'Tom', value: 'Tom' }, { text: 'Jerry', value: 'Jerry' }, ], filterMethod: (value: string | number | boolean, row: Record<string, unknown>) => row.name === value, }, { title: 'City', dataIndex: 'city', filters: [ { text: 'LA', value: 'LA' }, { text: 'NY', value: 'NY' }, { text: 'SF', value: 'SF' }, ], }, { title: 'Score', dataIndex: 'score', align: 'right', width: 100 }, ]
const data = [ { key: '1', name: 'Tom', city: 'LA', score: 90 }, { key: '2', name: 'Jerry', city: 'NY', score: 75 }, { key: '3', name: 'Tom', city: 'SF', score: 88 }, { key: '4', name: 'Spike', city: 'LA', score: 82 }, ]
  return (
    <>
      <Table columns={columns} dataSource={data} />
    </>
  )
}`,
};
export const fixedCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: 'Name', dataIndex: 'name', width: 120, fixed: 'left' }, { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Address', dataIndex: 'address', width: 280 }, { title: 'Zip', dataIndex: 'zip', width: 100 }, { title: 'Action', dataIndex: 'action', width: 100, fixed: 'right' }, ]
const data = Array.from({ length: 20 }).map((_, i) => ({ key: String(i + 1), name: \`User \${i + 1}\`, date: \`2016-05-\${String((i % 28) + 1).padStart(2, '0')}\`, address: 'No. 189, Grove St, Los Angeles', zip: \`9000\${i}\`, action: '查看', }))
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    :scroll="{ x: 800, y: 240 }"
    bordered
  />
</template>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: 'Name', dataIndex: 'name', width: 120, fixed: 'left' }, { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Address', dataIndex: 'address', width: 280 }, { title: 'Zip', dataIndex: 'zip', width: 100 }, { title: 'Action', dataIndex: 'action', width: 100, fixed: 'right' }, ]
const data = Array.from({ length: 20 }).map((_, i) => ({ key: String(i + 1), name: \`User \${i + 1}\`, date: \`2016-05-\${String((i % 28) + 1).padStart(2, '0')}\`, address: 'No. 189, Grove St, Los Angeles', zip: \`9000\${i}\`, action: '查看', }))
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    :scroll="{ x: 800, y: 240 }"
    bordered
  />
</template>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: 'Name', dataIndex: 'name', width: 120, fixed: 'left' }, { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Address', dataIndex: 'address', width: 280 }, { title: 'Zip', dataIndex: 'zip', width: 100 }, { title: 'Action', dataIndex: 'action', width: 100, fixed: 'right' }, ]
const data = Array.from({ length: 20 }).map((_, i) => ({ key: String(i + 1), name: \`User \${i + 1}\`, date: \`2016-05-\${String((i % 28) + 1).padStart(2, '0')}\`, address: 'No. 189, Grove St, Los Angeles', zip: \`9000\${i}\`, action: '查看', }))
  return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          scroll={{ x: 800, y: 240 }}
          bordered />
    </>
  )
}`,
};
export const expandCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { type: 'expand', width: 48 }, { title: 'Name', dataIndex: 'name', width: 120 }, { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Address', dataIndex: 'address' }, ]
const nestedColumns = [ { title: '联系人', dataIndex: 'contact', width: 120 }, { title: '电话', dataIndex: 'phone', width: 140 }, { title: '备注', dataIndex: 'note' }, ]
const data = [ { key: '1', name: 'Tom', date: '2016-05-03', address: 'No. 189, Grove St, Los Angeles', // 勿用 children：会被主表识别为树形子行；嵌套表格数据请用其它字段名 contacts: [ { key: '1-1', contact: 'Spike', phone: '+1-555-0100', note: '快递可放门卫' }, { key: '1-2', contact: 'Tyke', phone: '+1-555-0101', note: '靠近地铁站' }, ], }, { key: '2', name: 'Jerry', date: '2016-05-02', address: 'No. 189, Grove St, Los Angeles', contacts: [ { key: '2-1', contact: 'Nibbles', phone: '+1-555-0200', note: '周末联系' }, ], }, ]
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    default-expand-all-rows
    size="small"
  >
    <template #expandedRow="{ row }">
      <div class="nested">
        <YpTable
          :columns="nestedColumns"
          :data-source="row.contacts"
          size="small"
          :hover="false"
        />
      </div>
    </template>
  </YpTable>
</template>

<style scoped>
.nested {
  padding: 4px 0 4px 8px;
}
.nested :deep(.yp-table) {
  background: transparent;
}
</style>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { type: 'expand', width: 48 }, { title: 'Name', dataIndex: 'name', width: 120 }, { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Address', dataIndex: 'address' }, ]
const nestedColumns = [ { title: '联系人', dataIndex: 'contact', width: 120 }, { title: '电话', dataIndex: 'phone', width: 140 }, { title: '备注', dataIndex: 'note' }, ]
const data = [ { key: '1', name: 'Tom', date: '2016-05-03', address: 'No. 189, Grove St, Los Angeles', // 勿用 children：会被主表识别为树形子行；嵌套表格数据请用其它字段名 contacts: [ { key: '1-1', contact: 'Spike', phone: '+1-555-0100', note: '快递可放门卫' }, { key: '1-2', contact: 'Tyke', phone: '+1-555-0101', note: '靠近地铁站' }, ], }, { key: '2', name: 'Jerry', date: '2016-05-02', address: 'No. 189, Grove St, Los Angeles', contacts: [ { key: '2-1', contact: 'Nibbles', phone: '+1-555-0200', note: '周末联系' }, ], }, ]
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    default-expand-all-rows
    size="small"
  >
    <template #expandedRow="{ row }">
      <div class="nested">
        <yp-table
          :columns="nestedColumns"
          :data-source="row.contacts"
          size="small"
          :hover="false"
        />
      </div>
    </template>
  </yp-table>
</template>

<style scoped>
.nested {
  padding: 4px 0 4px 8px;
}
.nested :deep(.yp-table) {
  background: transparent;
}
</style>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { type: 'expand', width: 48 }, { title: 'Name', dataIndex: 'name', width: 120 }, { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Address', dataIndex: 'address' }, ]
const nestedColumns = [ { title: '联系人', dataIndex: 'contact', width: 120 }, { title: '电话', dataIndex: 'phone', width: 140 }, { title: '备注', dataIndex: 'note' }, ]
const data = [ { key: '1', name: 'Tom', date: '2016-05-03', address: 'No. 189, Grove St, Los Angeles', // 勿用 children：会被主表识别为树形子行；嵌套表格数据请用其它字段名 contacts: [ { key: '1-1', contact: 'Spike', phone: '+1-555-0100', note: '快递可放门卫' }, { key: '1-2', contact: 'Tyke', phone: '+1-555-0101', note: '靠近地铁站' }, ], }, { key: '2', name: 'Jerry', date: '2016-05-02', address: 'No. 189, Grove St, Los Angeles', contacts: [ { key: '2-1', contact: 'Nibbles', phone: '+1-555-0200', note: '周末联系' }, ], }, ]
  return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          default-expand-all-rows
          size="small"
        >
          <>
            <div className="nested">
              <Table
                columns={nestedColumns}
                dataSource={row.contacts}
                size="small"
                hover={false} />
            </div>
          </>
        </Table>
    </>
  )
}`,
};
export const paginationCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: 'ID', dataIndex: 'id', width: 80 }, { title: 'Name', dataIndex: 'name', width: 120 }, { title: 'Status', dataIndex: 'status', width: 100 }, { title: 'Address', dataIndex: 'address' }, ]
const data = Array.from({ length: 23 }, (_, i) => ({ key: String(i + 1), id: i + 1, name: \`User \${i + 1}\`, status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Pending' : 'Closed', address: 'No. 189, Grove St, Los Angeles', }))
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    :pagination="{ pageSize: 5, showQuickJumper: true, showSizeChanger: true }"
    :max-height="280"
    stripe
  />
</template>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: 'ID', dataIndex: 'id', width: 80 }, { title: 'Name', dataIndex: 'name', width: 120 }, { title: 'Status', dataIndex: 'status', width: 100 }, { title: 'Address', dataIndex: 'address' }, ]
const data = Array.from({ length: 23 }, (_, i) => ({ key: String(i + 1), id: i + 1, name: \`User \${i + 1}\`, status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Pending' : 'Closed', address: 'No. 189, Grove St, Los Angeles', }))
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    :pagination="{ pageSize: 5, showQuickJumper: true, showSizeChanger: true }"
    :max-height="280"
    stripe
  />
</template>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: 'ID', dataIndex: 'id', width: 80 }, { title: 'Name', dataIndex: 'name', width: 120 }, { title: 'Status', dataIndex: 'status', width: 100 }, { title: 'Address', dataIndex: 'address' }, ]
const data = Array.from({ length: 23 }, (_, i) => ({ key: String(i + 1), id: i + 1, name: \`User \${i + 1}\`, status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Pending' : 'Closed', address: 'No. 189, Grove St, Los Angeles', }))
  return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          pagination={{ pageSize: 5, showQuickJumper: true, showSizeChanger: true }}
          maxHeight={280}
          stripe />
    </>
  )
}`,
};
export const loadingCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Table } from 'yp-plus'

const loading = ref(false)
const columns = [ { title: 'Name', dataIndex: 'name' }, { title: 'Email', dataIndex: 'email', ellipsis: true }, ]
const data = ref([ { key: '1', name: 'Tom', email: 'tom@example.com' }, { key: '2', name: 'Jerry', email: 'jerry@example.com' }, ])
function reload() { loading.value = true
setTimeout(() => { loading.value = false }, 1200) }
</script>

<template>
  <div class="demo-stack">
    <YpButton size="sm" @click="reload">重新加载</YpButton>
    <YpTable
      :columns="columns"
      :data-source="data"
      :loading="loading"
      empty-text="暂无数据"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
}
.demo-stack :deep(.yp-table) {
  width: 100%;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Table } from 'yp-ui'

const loading = ref(false)
const columns = [ { title: 'Name', dataIndex: 'name' }, { title: 'Email', dataIndex: 'email', ellipsis: true }, ]
const data = ref([ { key: '1', name: 'Tom', email: 'tom@example.com' }, { key: '2', name: 'Jerry', email: 'jerry@example.com' }, ])
function reload() { loading.value = true
setTimeout(() => { loading.value = false }, 1200) }
</script>

<template>
  <div class="demo-stack">
    <yp-button size="sm" @click="reload">重新加载</yp-button>
    <yp-table
      :columns="columns"
      :data-source="data"
      :loading="loading"
      empty-text="暂无数据"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
}
.demo-stack :deep(.yp-table) {
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Table } from 'yp-react'

export function Demo() {
  const [loading, setLoading] = useState(false)
const [data, setData] = useState([ { key: '1', name: 'Tom', email: 'tom@example.com' }, { key: '2', name: 'Jerry', email: 'jerry@example.com' }, ])
const columns = [ { title: 'Name', dataIndex: 'name' }, { title: 'Email', dataIndex: 'email', ellipsis: true }, ]
function reload() { loading.value = true
setTimeout(() => { loading.value = false }, 1200) }
return (
    <>
      <div className="demo-stack">
          <Button size="sm" onClick={reload}>重新加载</Button>
          <Table
            columns={columns}
            dataSource={data}
            loading={loading}
            emptyText="暂无数据" />
        </div>
    </>
  )
}`,
};
export const treeCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: '部门 / 小组', dataIndex: 'name', width: 280 }, { title: '负责人', dataIndex: 'leader', width: 120 }, { title: '人数', dataIndex: 'count', align: 'right', width: 100 }, ]
const data = [ { key: '1', name: '研发中心', leader: 'Alice', count: 42, children: [ { key: '1-1', name: '前端组', leader: 'Bob', count: 12 }, { key: '1-2', name: '后端组', leader: 'Carol', count: 18, children: [ { key: '1-2-1', name: '基础架构', leader: 'Dave', count: 6 }, { key: '1-2-2', name: '业务研发', leader: 'Eve', count: 12 }, ], }, ], }, { key: '2', name: '市场部', leader: 'Frank', count: 15 }, ]
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    default-expand-all-rows
    bordered
  />
</template>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: '部门 / 小组', dataIndex: 'name', width: 280 }, { title: '负责人', dataIndex: 'leader', width: 120 }, { title: '人数', dataIndex: 'count', align: 'right', width: 100 }, ]
const data = [ { key: '1', name: '研发中心', leader: 'Alice', count: 42, children: [ { key: '1-1', name: '前端组', leader: 'Bob', count: 12 }, { key: '1-2', name: '后端组', leader: 'Carol', count: 18, children: [ { key: '1-2-1', name: '基础架构', leader: 'Dave', count: 6 }, { key: '1-2-2', name: '业务研发', leader: 'Eve', count: 12 }, ], }, ], }, { key: '2', name: '市场部', leader: 'Frank', count: 15 }, ]
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    default-expand-all-rows
    bordered
  />
</template>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: '部门 / 小组', dataIndex: 'name', width: 280 }, { title: '负责人', dataIndex: 'leader', width: 120 }, { title: '人数', dataIndex: 'count', align: 'right', width: 100 }, ]
const data = [ { key: '1', name: '研发中心', leader: 'Alice', count: 42, children: [ { key: '1-1', name: '前端组', leader: 'Bob', count: 12 }, { key: '1-2', name: '后端组', leader: 'Carol', count: 18, children: [ { key: '1-2-1', name: '基础架构', leader: 'Dave', count: 6 }, { key: '1-2-2', name: '业务研发', leader: 'Eve', count: 12 }, ], }, ], }, { key: '2', name: '市场部', leader: 'Frank', count: 15 }, ]
  return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          default-expand-all-rows
          bordered />
    </>
  )
}`,
};
export const summaryCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: '商品', dataIndex: 'name', width: 160 }, { title: '单价', dataIndex: 'price', align: 'right', width: 120 }, { title: '数量', dataIndex: 'qty', align: 'right', width: 100 }, { title: '小计', dataIndex: 'total', align: 'right', width: 120 }, ]
const data = [ { key: '1', name: '键盘', price: 299, qty: 2, total: 598 }, { key: '2', name: '鼠标', price: 89, qty: 3, total: 267 }, { key: '3', name: '显示器', price: 1299, qty: 1, total: 1299 }, ]
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    show-summary
    sum-text="合计"
    bordered
  />
</template>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: '商品', dataIndex: 'name', width: 160 }, { title: '单价', dataIndex: 'price', align: 'right', width: 120 }, { title: '数量', dataIndex: 'qty', align: 'right', width: 100 }, { title: '小计', dataIndex: 'total', align: 'right', width: 120 }, ]
const data = [ { key: '1', name: '键盘', price: 299, qty: 2, total: 598 }, { key: '2', name: '鼠标', price: 89, qty: 3, total: 267 }, { key: '3', name: '显示器', price: 1299, qty: 1, total: 1299 }, ]
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    show-summary
    sum-text="合计"
    bordered
  />
</template>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: '商品', dataIndex: 'name', width: 160 }, { title: '单价', dataIndex: 'price', align: 'right', width: 120 }, { title: '数量', dataIndex: 'qty', align: 'right', width: 100 }, { title: '小计', dataIndex: 'total', align: 'right', width: 120 }, ]
const data = [ { key: '1', name: '键盘', price: 299, qty: 2, total: 598 }, { key: '2', name: '鼠标', price: 89, qty: 3, total: 267 }, { key: '3', name: '显示器', price: 1299, qty: 1, total: 1299 }, ]
  return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          show-summary
          sumText="合计"
          bordered />
    </>
  )
}`,
};
export const spanCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: '类别', dataIndex: 'category', width: 120 }, { title: '商品', dataIndex: 'name', width: 140 }, { title: '规格', dataIndex: 'spec' }, { title: '库存', dataIndex: 'stock', align: 'right', width: 100 }, ]
const data = [ { key: '1', category: '外设', name: '机械键盘', spec: '青轴 87 键', stock: 24 }, { key: '2', category: '外设', name: '电竞鼠标', spec: '有线 16000 DPI', stock: 56 }, { key: '3', category: '外设', name: '鼠标垫', spec: '900×400', stock: 120 }, { key: '4', category: '显示器', name: '27 寸 4K', spec: 'IPS HDR', stock: 8 }, { key: '5', category: '显示器', name: '24 寸 FHD', spec: 'IPS 144Hz', stock: 15 }, ]
function spanMethod(row: Record<string, unknown>, _column: unknown, _ri: number, columnIndex: number) { if (columnIndex !== 0) return const category = String(row.category)
const sameCat = data.filter((r) => r.category === category)
const firstIdx = data.findIndex((r) => r.category === category)
const rowIdx = data.findIndex((r) => r.key === row.key) if (rowIdx === firstIdx) return { rowspan: sameCat.length, colspan: 1 }
return { rowspan: 0, colspan: 0 } }
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    :span-method="spanMethod"
    bordered
  />
</template>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: '类别', dataIndex: 'category', width: 120 }, { title: '商品', dataIndex: 'name', width: 140 }, { title: '规格', dataIndex: 'spec' }, { title: '库存', dataIndex: 'stock', align: 'right', width: 100 }, ]
const data = [ { key: '1', category: '外设', name: '机械键盘', spec: '青轴 87 键', stock: 24 }, { key: '2', category: '外设', name: '电竞鼠标', spec: '有线 16000 DPI', stock: 56 }, { key: '3', category: '外设', name: '鼠标垫', spec: '900×400', stock: 120 }, { key: '4', category: '显示器', name: '27 寸 4K', spec: 'IPS HDR', stock: 8 }, { key: '5', category: '显示器', name: '24 寸 FHD', spec: 'IPS 144Hz', stock: 15 }, ]
function spanMethod(row: Record<string, unknown>, _column: unknown, _ri: number, columnIndex: number) { if (columnIndex !== 0) return const category = String(row.category)
const sameCat = data.filter((r) => r.category === category)
const firstIdx = data.findIndex((r) => r.category === category)
const rowIdx = data.findIndex((r) => r.key === row.key) if (rowIdx === firstIdx) return { rowspan: sameCat.length, colspan: 1 }
return { rowspan: 0, colspan: 0 } }
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    :span-method="spanMethod"
    bordered
  />
</template>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: '类别', dataIndex: 'category', width: 120 }, { title: '商品', dataIndex: 'name', width: 140 }, { title: '规格', dataIndex: 'spec' }, { title: '库存', dataIndex: 'stock', align: 'right', width: 100 }, ]
const data = [ { key: '1', category: '外设', name: '机械键盘', spec: '青轴 87 键', stock: 24 }, { key: '2', category: '外设', name: '电竞鼠标', spec: '有线 16000 DPI', stock: 56 }, { key: '3', category: '外设', name: '鼠标垫', spec: '900×400', stock: 120 }, { key: '4', category: '显示器', name: '27 寸 4K', spec: 'IPS HDR', stock: 8 }, { key: '5', category: '显示器', name: '24 寸 FHD', spec: 'IPS 144Hz', stock: 15 }, ]
function spanMethod(row: Record<string, unknown>, _column: unknown, _ri: number, columnIndex: number) { if (columnIndex !== 0) return const category = String(row.category)
const sameCat = data.filter((r) => r.category === category)
const firstIdx = data.findIndex((r) => r.category === category)
const rowIdx = data.findIndex((r) => r.key === row.key) if (rowIdx === firstIdx) return { rowspan: sameCat.length, colspan: 1 }
return { rowspan: 0, colspan: 0 } }
return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          spanMethod={spanMethod}
          bordered />
    </>
  )
}`,
};
export const groupCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: '姓名', dataIndex: 'name', width: 120 }, { title: '语文', children: [ { title: '期中', dataIndex: 'chineseMid', align: 'right', width: 90 }, { title: '期末', dataIndex: 'chineseFinal', align: 'right', width: 90 }, ], }, { title: '数学', children: [ { title: '期中', dataIndex: 'mathMid', align: 'right', width: 90 }, { title: '期末', dataIndex: 'mathFinal', align: 'right', width: 90 }, ], }, ]
const data = [ { key: '1', name: 'Tom', chineseMid: 88, chineseFinal: 92, mathMid: 95, mathFinal: 97, }, { key: '2', name: 'Jerry', chineseMid: 76, chineseFinal: 80, mathMid: 82, mathFinal: 85, }, ]
</script>

<template><YpTable :columns="columns" :data-source="data" bordered /></template>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: '姓名', dataIndex: 'name', width: 120 }, { title: '语文', children: [ { title: '期中', dataIndex: 'chineseMid', align: 'right', width: 90 }, { title: '期末', dataIndex: 'chineseFinal', align: 'right', width: 90 }, ], }, { title: '数学', children: [ { title: '期中', dataIndex: 'mathMid', align: 'right', width: 90 }, { title: '期末', dataIndex: 'mathFinal', align: 'right', width: 90 }, ], }, ]
const data = [ { key: '1', name: 'Tom', chineseMid: 88, chineseFinal: 92, mathMid: 95, mathFinal: 97, }, { key: '2', name: 'Jerry', chineseMid: 76, chineseFinal: 80, mathMid: 82, mathFinal: 85, }, ]
</script>

<template><yp-table :columns="columns" :data-source="data" bordered /></template>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: '姓名', dataIndex: 'name', width: 120 }, { title: '语文', children: [ { title: '期中', dataIndex: 'chineseMid', align: 'right', width: 90 }, { title: '期末', dataIndex: 'chineseFinal', align: 'right', width: 90 }, ], }, { title: '数学', children: [ { title: '期中', dataIndex: 'mathMid', align: 'right', width: 90 }, { title: '期末', dataIndex: 'mathFinal', align: 'right', width: 90 }, ], }, ]
const data = [ { key: '1', name: 'Tom', chineseMid: 88, chineseFinal: 92, mathMid: 95, mathFinal: 97, }, { key: '2', name: 'Jerry', chineseMid: 76, chineseFinal: 80, mathMid: 82, mathFinal: 85, }, ]
  return (
    <>
      <Table columns={columns} dataSource={data} bordered />
    </>
  )
}`,
};
export const resizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Name', dataIndex: 'name', width: 120, resizable: true }, { title: 'City', dataIndex: 'city', width: 100 }, { title: 'Address', dataIndex: 'address', minWidth: 160 }, ]
const data = [ { key: '1', date: '2016-05-03', name: 'Tom', city: 'LA', address: 'No. 189, Grove St, Los Angeles' }, { key: '2', date: '2016-05-02', name: 'Jerry', city: 'NY', address: 'Broadway 221B' }, { key: '3', date: '2016-05-04', name: 'Spike', city: 'LA', address: 'Sunset Blvd.' }, ]
</script>

<template>
  <YpTable :columns="columns" :data-source="data" bordered />
  <p class="hint">
    开启 border 后，在表头列分隔处拖拽可调整列宽（列
    <code>resizable: false</code> 可禁用）。
  </p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Name', dataIndex: 'name', width: 120, resizable: true }, { title: 'City', dataIndex: 'city', width: 100 }, { title: 'Address', dataIndex: 'address', minWidth: 160 }, ]
const data = [ { key: '1', date: '2016-05-03', name: 'Tom', city: 'LA', address: 'No. 189, Grove St, Los Angeles' }, { key: '2', date: '2016-05-02', name: 'Jerry', city: 'NY', address: 'Broadway 221B' }, { key: '3', date: '2016-05-04', name: 'Spike', city: 'LA', address: 'Sunset Blvd.' }, ]
</script>

<template>
  <yp-table :columns="columns" :data-source="data" bordered />
  <p class="hint">
    开启 border 后，在表头列分隔处拖拽可调整列宽（列
    <code>resizable: false</code> 可禁用）。
  </p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Name', dataIndex: 'name', width: 120, resizable: true }, { title: 'City', dataIndex: 'city', width: 100 }, { title: 'Address', dataIndex: 'address', minWidth: 160 }, ]
const data = [ { key: '1', date: '2016-05-03', name: 'Tom', city: 'LA', address: 'No. 189, Grove St, Los Angeles' }, { key: '2', date: '2016-05-02', name: 'Jerry', city: 'NY', address: 'Broadway 221B' }, { key: '3', date: '2016-05-04', name: 'Spike', city: 'LA', address: 'Sunset Blvd.' }, ]
  return (
    <>
      <Table columns={columns} dataSource={data} bordered />
        <p className="hint">
          开启 border 后，在表头列分隔处拖拽可调整列宽（列
          <code>resizable: false</code> 可禁用）。
        </p>
    </>
  )
}`,
};
export const multiSortCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: '姓名', dataIndex: 'name', sorter: { compare: (a, b) => String(a.name).localeCompare(String(b.name)), multiple: 1, }, width: 120, }, { title: '部门', dataIndex: 'dept', sorter: { compare: (a, b) => String(a.dept).localeCompare(String(b.dept)), multiple: 2, }, width: 120, }, { title: '工龄', dataIndex: 'years', sorter: { compare: (a, b) => Number(a.years) - Number(b.years), multiple: 3, }, align: 'right', width: 100, }, ]
const data = [ { key: '1', name: 'Tom', dept: '研发', years: 5 }, { key: '2', name: 'Jerry', dept: '市场', years: 3 }, { key: '3', name: 'Spike', dept: '研发', years: 8 }, { key: '4', name: 'Tyke', dept: '研发', years: 2 }, ]
</script>

<template>
  <YpTable :columns="columns" :data-source="data" />
  <p class="hint">
    列 <code>sorter.multiple</code> 越小优先级越高，可同时多列排序。
  </p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: '姓名', dataIndex: 'name', sorter: { compare: (a, b) => String(a.name).localeCompare(String(b.name)), multiple: 1, }, width: 120, }, { title: '部门', dataIndex: 'dept', sorter: { compare: (a, b) => String(a.dept).localeCompare(String(b.dept)), multiple: 2, }, width: 120, }, { title: '工龄', dataIndex: 'years', sorter: { compare: (a, b) => Number(a.years) - Number(b.years), multiple: 3, }, align: 'right', width: 100, }, ]
const data = [ { key: '1', name: 'Tom', dept: '研发', years: 5 }, { key: '2', name: 'Jerry', dept: '市场', years: 3 }, { key: '3', name: 'Spike', dept: '研发', years: 8 }, { key: '4', name: 'Tyke', dept: '研发', years: 2 }, ]
</script>

<template>
  <yp-table :columns="columns" :data-source="data" />
  <p class="hint">
    列 <code>sorter.multiple</code> 越小优先级越高，可同时多列排序。
  </p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: '姓名', dataIndex: 'name', sorter: { compare: (a, b) => String(a.name).localeCompare(String(b.name)), multiple: 1, }, width: 120, }, { title: '部门', dataIndex: 'dept', sorter: { compare: (a, b) => String(a.dept).localeCompare(String(b.dept)), multiple: 2, }, width: 120, }, { title: '工龄', dataIndex: 'years', sorter: { compare: (a, b) => Number(a.years) - Number(b.years), multiple: 3, }, align: 'right', width: 100, }, ]
const data = [ { key: '1', name: 'Tom', dept: '研发', years: 5 }, { key: '2', name: 'Jerry', dept: '市场', years: 3 }, { key: '3', name: 'Spike', dept: '研发', years: 8 }, { key: '4', name: 'Tyke', dept: '研发', years: 2 }, ]
  return (
    <>
      <Table columns={columns} dataSource={data} />
        <p className="hint">
          列 <code>sorter.multiple</code> 越小优先级越高，可同时多列排序。
        </p>
    </>
  )
}`,
};
export const virtualCodes: DemoCodes = {
  vue3: `<script setup>
import { Table } from 'yp-plus'

const columns = [ { title: 'ID', dataIndex: 'id', width: 72 }, { title: 'Name', dataIndex: 'name', width: 140 }, { title: 'Department', dataIndex: 'dept', width: 120 }, { title: 'Address', dataIndex: 'address' }, ]
const data = Array.from({ length: 200 }, (_, i) => ({ key: String(i + 1), id: i + 1, name: \`User \${i + 1}\`, dept: ['研发', '产品', '设计', '运营'][i % 4], address: \`No. \${(i % 50) + 1}, Grove St, Los Angeles\`, }))
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    virtual
    :row-height="48"
    :scroll="{ y: 320 }"
    stripe
    bordered
  />
  <p class="hint">
    约 200 行数据；<code>virtual</code> + <code>scroll.y</code>（或
    <code>max-height</code>）开启虚拟滚动，可用
    <code>rowHeight</code> 指定行高。
  </p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  vue2: `<script>
import { Table } from 'yp-ui'

const columns = [ { title: 'ID', dataIndex: 'id', width: 72 }, { title: 'Name', dataIndex: 'name', width: 140 }, { title: 'Department', dataIndex: 'dept', width: 120 }, { title: 'Address', dataIndex: 'address' }, ]
const data = Array.from({ length: 200 }, (_, i) => ({ key: String(i + 1), id: i + 1, name: \`User \${i + 1}\`, dept: ['研发', '产品', '设计', '运营'][i % 4], address: \`No. \${(i % 50) + 1}, Grove St, Los Angeles\`, }))
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    virtual
    :row-height="48"
    :scroll="{ y: 320 }"
    stripe
    bordered
  />
  <p class="hint">
    约 200 行数据；<code>virtual</code> + <code>scroll.y</code>（或
    <code>max-height</code>）开启虚拟滚动，可用
    <code>rowHeight</code> 指定行高。
  </p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  react: `import { Table } from 'yp-react'

export function Demo() {
  const columns = [ { title: 'ID', dataIndex: 'id', width: 72 }, { title: 'Name', dataIndex: 'name', width: 140 }, { title: 'Department', dataIndex: 'dept', width: 120 }, { title: 'Address', dataIndex: 'address' }, ]
const data = Array.from({ length: 200 }, (_, i) => ({ key: String(i + 1), id: i + 1, name: \`User \${i + 1}\`, dept: ['研发', '产品', '设计', '运营'][i % 4], address: \`No. \${(i % 50) + 1}, Grove St, Los Angeles\`, }))
  return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          virtual
          rowHeight={48}
          scroll={{ y: 320 }}
          stripe
          bordered />
        <p className="hint">
          约 200 行数据；<code>virtual</code> + <code>scroll.y</code>（或
          <code>max-height</code>）开启虚拟滚动，可用
          <code>rowHeight</code> 指定行高。
        </p>
    </>
  )
}`,
};
export const dragSortCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Table } from 'yp-plus'

import type { TableDragSortContext, TableRow } from 'yp-shared'
const columns = [ { title: 'Name', dataIndex: 'name', width: 140 }, { title: 'Role', dataIndex: 'role', width: 120 }, { title: 'City', dataIndex: 'city' }, ]
const data = ref([ { key: '1', name: 'Alice', role: 'Engineer', city: 'Shanghai' }, { key: '2', name: 'Bob', role: 'Designer', city: 'Beijing' }, { key: '3', name: 'Carol', role: 'PM', city: 'Shenzhen' }, { key: '4', name: 'Dave', role: 'QA', city: 'Hangzhou' }, { key: '5', name: 'Eve', role: 'Ops', city: 'Chengdu' }, ])
const lastEvent = ref('')
function onDragSort(ctx: TableDragSortContext) { if (ctx.sort === 'row') { data.value = ctx.newData as TableRow[]
lastEvent.value = \`行 \${ctx.currentIndex + 1} → \${ctx.targetIndex + 1}\` } }
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    drag-sort="row-handler"
    bordered
    @drag-sort="onDragSort"
  />
  <p class="hint">
    <code>drag-sort="row-handler"</code> 会在左侧注入拖拽手柄列；亦可为列设置
    <code>drag: true</code> 自定义手柄。拖拽结束后 <code>dragSort</code> /
    <code>onDragSort</code> 返回 <code>newData</code>
  </p>
  <p v-if="lastEvent" class="hint">最近一次：{{ lastEvent }}</p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Table } from 'yp-ui'

import type { TableDragSortContext, TableRow } from 'yp-shared'
const columns = [ { title: 'Name', dataIndex: 'name', width: 140 }, { title: 'Role', dataIndex: 'role', width: 120 }, { title: 'City', dataIndex: 'city' }, ]
const data = ref([ { key: '1', name: 'Alice', role: 'Engineer', city: 'Shanghai' }, { key: '2', name: 'Bob', role: 'Designer', city: 'Beijing' }, { key: '3', name: 'Carol', role: 'PM', city: 'Shenzhen' }, { key: '4', name: 'Dave', role: 'QA', city: 'Hangzhou' }, { key: '5', name: 'Eve', role: 'Ops', city: 'Chengdu' }, ])
const lastEvent = ref('')
function onDragSort(ctx: TableDragSortContext) { if (ctx.sort === 'row') { data.value = ctx.newData as TableRow[]
lastEvent.value = \`行 \${ctx.currentIndex + 1} → \${ctx.targetIndex + 1}\` } }
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    drag-sort="row-handler"
    bordered
    @drag-sort="onDragSort"
  />
  <p class="hint">
    <code>drag-sort="row-handler"</code> 会在左侧注入拖拽手柄列；亦可为列设置
    <code>drag: true</code> 自定义手柄。拖拽结束后 <code>dragSort</code> /
    <code>onDragSort</code> 返回 <code>newData</code>
  </p>
  <p v-if="lastEvent" class="hint">最近一次：{{ lastEvent }}</p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  react: `import { useState } from 'react'
import { Table } from 'yp-react'

export function Demo() {
  const [data, setData] = useState([ { key: '1', name: 'Alice', role: 'Engineer', city: 'Shanghai' }, { key: '2', name: 'Bob', role: 'Designer', city: 'Beijing' }, { key: '3', name: 'Carol', role: 'PM', city: 'Shenzhen' }, { key: '4', name: 'Dave', role: 'QA', city: 'Hangzhou' }, { key: '5', name: 'Eve', role: 'Ops', city: 'Chengdu' }, ])
const [lastEvent, setLastEvent] = useState('')
const columns = [ { title: 'Name', dataIndex: 'name', width: 140 }, { title: 'Role', dataIndex: 'role', width: 120 }, { title: 'City', dataIndex: 'city' }, ]
function onDragSort(ctx: TableDragSortContext) { if (ctx.sort === 'row') { data.value = ctx.newData as TableRow[]
lastEvent.value = \`行 \${ctx.currentIndex + 1} → \${ctx.targetIndex + 1}\` } }
return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          dragSort="row-handler"
          bordered
          onDragSort={onDragSort} />
        <p className="hint">
          <code>drag-sort="row-handler"</code> 会在左侧注入拖拽手柄列；亦可为列设置
          <code>drag: true</code> 自定义手柄。拖拽结束后 <code>dragSort</code> /
          <code>onDragSort</code> 返回 <code>newData</code>
        </p>
        <p className="hint">最近一次：{{ lastEvent }}</p>
    </>
  )
}`,
};
export const editableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Table } from 'yp-plus'

import type { TableEditContext } from 'yp-shared'
const columns = [ { title: 'ID', dataIndex: 'id', width: 72 }, { title: 'Name', dataIndex: 'name', width: 160, editable: true }, { title: 'Status', dataIndex: 'status', width: 100 }, { title: 'Email', dataIndex: 'email' }, ]
const data = [ { key: '1', id: 1, name: 'Tom', status: 'Active', email: 'tom@example.com' }, { key: '2', id: 2, name: 'Jerry', status: 'Pending', email: 'jerry@example.com' }, { key: '3', id: 3, name: 'Spike', status: 'Active', email: 'spike@example.com' }, ]
const lastEdit = ref('')
function onEditChange(ctx: TableEditContext) { lastEdit.value = \`\${ctx.column.title ?? '列'}：\${ctx.value} → \${ctx.newValue}\` }
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    bordered
    @edit-change="onEditChange"
  />
  <p class="hint">
    Name 列已开启 <code>editable</code>，双击单元格进入编辑，Enter 确认、Esc
    取消。
  </p>
  <p v-if="lastEdit" class="hint">最近编辑：{{ lastEdit }}</p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Table } from 'yp-ui'

import type { TableEditContext } from 'yp-shared'
const columns = [ { title: 'ID', dataIndex: 'id', width: 72 }, { title: 'Name', dataIndex: 'name', width: 160, editable: true }, { title: 'Status', dataIndex: 'status', width: 100 }, { title: 'Email', dataIndex: 'email' }, ]
const data = [ { key: '1', id: 1, name: 'Tom', status: 'Active', email: 'tom@example.com' }, { key: '2', id: 2, name: 'Jerry', status: 'Pending', email: 'jerry@example.com' }, { key: '3', id: 3, name: 'Spike', status: 'Active', email: 'spike@example.com' }, ]
const lastEdit = ref('')
function onEditChange(ctx: TableEditContext) { lastEdit.value = \`\${ctx.column.title ?? '列'}：\${ctx.value} → \${ctx.newValue}\` }
</script>

<template>
  <yp-table
    :columns="columns"
    :data-source="data"
    bordered
    @edit-change="onEditChange"
  />
  <p class="hint">
    Name 列已开启 <code>editable</code>，双击单元格进入编辑，Enter 确认、Esc
    取消。
  </p>
  <p v-if="lastEdit" class="hint">最近编辑：{{ lastEdit }}</p>
</template>

<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  react: `import { useState } from 'react'
import { Table } from 'yp-react'

export function Demo() {
  const [lastEdit, setLastEdit] = useState('')
const columns = [ { title: 'ID', dataIndex: 'id', width: 72 }, { title: 'Name', dataIndex: 'name', width: 160, editable: true }, { title: 'Status', dataIndex: 'status', width: 100 }, { title: 'Email', dataIndex: 'email' }, ]
const data = [ { key: '1', id: 1, name: 'Tom', status: 'Active', email: 'tom@example.com' }, { key: '2', id: 2, name: 'Jerry', status: 'Pending', email: 'jerry@example.com' }, { key: '3', id: 3, name: 'Spike', status: 'Active', email: 'spike@example.com' }, ]
function onEditChange(ctx: TableEditContext) { lastEdit.value = \`\${ctx.column.title ?? '列'}：\${ctx.value} → \${ctx.newValue}\` }
return (
    <>
      <Table
          columns={columns}
          dataSource={data}
          bordered
          onEditChange={onEditChange} />
        <p className="hint">
          Name 列已开启 <code>editable</code>，双击单元格进入编辑，Enter 确认、Esc
          取消。
        </p>
        <p className="hint">最近编辑：{{ lastEdit }}</p>
    </>
  )
}`,
};
