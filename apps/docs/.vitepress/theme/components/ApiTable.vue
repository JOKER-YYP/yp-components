<script setup lang="ts">
export interface ApiRow {
  name: string
  type: string
  defaultValue: string
  description: string
  version?: string
}

defineProps<{
  title?: string
  rows: ApiRow[]
}>()
</script>

<template>
  <div class="api-table-wrap">
    <h3 v-if="title" class="api-table-title">{{ title }}</h3>
    <div class="api-table-scroll">
      <table class="api-table">
        <thead>
          <tr>
            <th>名称</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
            <th>版本</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.name">
            <td><code>{{ row.name }}</code></td>
            <td><code class="api-type">{{ row.type }}</code></td>
            <td><code>{{ row.defaultValue }}</code></td>
            <td>{{ row.description }}</td>
            <td>{{ row.version || '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.api-table-wrap {
  margin: 16px 0 28px;
}

.api-table-title {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 600;
  color: var(--yp-demo-text, #141a22);
  border: 0;
}

.api-table-scroll {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--yp-demo-border, #e2e8f0);
  border-radius: 6px;
}

.api-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  background: var(--yp-demo-bg, #fff);
}

.api-table th,
.api-table td {
  padding: 12px 16px;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--yp-demo-border, #e2e8f0);
  color: var(--yp-demo-text, #141a22);
}

.api-table th {
  background: var(--yp-demo-code-bg, #f4f6f8);
  font-weight: 600;
  white-space: nowrap;
}

.api-table tr:last-child td {
  border-bottom: 0;
}

.api-table code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--yp-demo-code-bg, #f4f6f8);
  color: var(--yp-demo-text, #141a22);
  word-break: break-word;
}

.api-table .api-type {
  color: #0b7ea4;
}
</style>
