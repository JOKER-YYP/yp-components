<script setup lang="ts">
import { ref } from "vue";
const a = ref("demo");
const b = ref("");
const protocol = ref("https://");
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 480px"
  >
    <YpInputAdornment prepend="http://" append=".com" disabled block>
      <YpInput v-model="a" disabled placeholder="禁用" block />
    </YpInputAdornment>
    <YpInputAdornment prepend="¥" append="CNY" status="error" block>
      <YpInput v-model="b" status="error" placeholder="校验错误" block />
    </YpInputAdornment>
    <YpInputAdornment borderless prepend="搜" block>
      <YpInput v-model="b" borderless placeholder="无边框" block />
    </YpInputAdornment>
    <YpInputAdornment block>
      <template #prepend>
        <YpSelect
          v-model="protocol"
          :options="[
            { label: 'http://', value: 'http://' },
            { label: 'https://', value: 'https://' },
          ]"
          style="width: 108px"
        />
      </template>
      <YpInput v-model="a" placeholder="带下拉装饰" block />
      <template #append>.com</template>
    </YpInputAdornment>
  </div>
</template>
