<template>
  <div class="page yp-reset">
    <h1>yp-ui (Vue 2)</h1>
    <p>对标 element-ui：npm i yp-ui</p>
    <div class="row">
      <yp-button theme="primary">主要</yp-button>
      <yp-button variant="outline">描边</yp-button>
      <yp-button variant="dashed">虚框</yp-button>
      <yp-button variant="text">文字</yp-button>
      <yp-button theme="primary" loading>加载</yp-button>
      <yp-button theme="danger" disabled>禁用</yp-button>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'App',
})
</script>

<style>
.page {
  padding: 32px;
}
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
}
</style>
