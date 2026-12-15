<script setup lang="ts">
import { ref } from 'vue'

let idx = 2
const active = ref('1')
const renamable = ref(false)
const panes = ref([
  { key: '1', label: 'Tab 1', content: 'Tab 1 content' },
  { key: '2', label: 'Tab 2', content: 'Tab 2 content' },
])

function onEdit(
  key: string | undefined,
  action: 'add' | 'remove' | 'rename',
  label?: string,
) {
  if (action === 'add') {
    const name = String(++idx)
    
panes.value.push({
      key: name,
      label: `Tab ${name}`,
      content: `Tab ${name} content`,
    })
    
active.value = name
    return
  }
  if (!key) return
  if (action === 'rename') {
    const pane = panes.value.find((p) => p.key === key)
    if (pane && label) pane.label = label
    return
  }
  const i = panes.value.findIndex((p) => p.key === key)
  if (i < 0) return
  panes.value.splice(i, 1)
  if (active.value === key) {
    const next = panes.value[i] || panes.value[i - 1]
    active.value = next?.key ?? ''
  }
}
</script>

<template>
  <div class="demo-editable">
    <div class="demo-editable__toolbar">
      <YpButton
        size="sm"
        :variant="renamable ? 'solid' : 'outline'"
        @click="renamable = !renamable"
      >
        {{ renamable ? '关闭改名' : '开启改名' }}
      </YpButton>
      <span v-if="renamable" class="demo-editable__hint"
        >双击页签标题可改名</span
      >
    </div>
    <YpTabs
      v-model="active"
      type="card"
      editable
      :renamable="renamable"
      @edit="onEdit"
    >
      <YpTabPane
        v-for="pane in panes"
        :key="pane.key"
        :tab-key="pane.key"
        :label="pane.label"
      >
        {{ pane.content }}
      </YpTabPane>
    </YpTabs>
  </div>
</template>
<style scoped>
.demo-editable {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.demo-editable__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.demo-editable__hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
