<script setup lang="ts">
import { ref } from 'vue'

type Item = { id: string; label: string; required: boolean }

const list = ref<Item[]>([{ id: '1', label: '标题', required: true }])

function onCreate(): Item {
  return {
    id: String(Date.now()),
    label: '',
    required: false,
  }
}
</script>

<template>
  <YpDynamicInput
    v-model="list"
    :min="1"
    :max="5"
    key-field="id"
    :on-create="onCreate"
    create-button-text="添加字段"
  >
    <template #default="{ value, update }">
      <YpInput
        :model-value="value.label"
        placeholder="字段名"
        style="flex: 1"
        @update:model-value="(v) => update({ ...value, label: v })"
      />
      <YpCheckbox
        :model-value="value.required"
        @update:model-value="(v) => update({ ...value, required: v })"
      >
        必填
      </YpCheckbox>
    </template>
  </YpDynamicInput>
</template>
