import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Pagination } from 'yp-plus'

const page = ref(1);
</script>

<template>
  <YpPagination v-model:current="page" :total="86" />
  <p class="hint">当前页：{{ page }}</p>
</template>

<style scoped>
.hint {
  margin-top: 8px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Pagination } from 'yp-ui'

const page = ref(1);
</script>

<template>
  <yp-pagination v-model:current="page" :total="86" />
  <p class="hint">当前页：{{ page }}</p>
</template>

<style scoped>
.hint {
  margin-top: 8px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  react: `import { useState } from 'react'
import { Pagination } from 'yp-react'

export function Demo() {
  const [page, setPage] = useState(1)
  ;
  return (
    <>
      <Pagination current={page} onCurrentChange={setPage} total={86} />
        <p className="hint">当前页：{{ page }}</p>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Pagination } from 'yp-plus'

const page = ref(1);
const size = ref(10);
</script>

<template>
  <div class="stack">
    <YpPagination
      v-model:current="page"
      v-model:page-size="size"
      :total="200"
      show-size-changer
      show-total
      show-quick-jumper
      :page-size-options="[10, 20, 50, 100]"
    />
    <p class="hint">当前：第 {{ page }} 页，每页 {{ size }} 条</p>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hint {
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Pagination } from 'yp-ui'

const page = ref(1);
const size = ref(10);
</script>

<template>
  <div class="stack">
    <yp-pagination
      v-model:current="page"
      v-model:page-size="size"
      :total="200"
      show-size-changer
      show-total
      show-quick-jumper
      :page-size-options="[10, 20, 50, 100]"
    />
    <p class="hint">当前：第 {{ page }} 页，每页 {{ size }} 条</p>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hint {
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>`,
  react: `import { useState } from 'react'
import { Pagination } from 'yp-react'

export function Demo() {
  const [page, setPage] = useState(1)
const [size, setSize] = useState(10)
  ;
  ;
  return (
    <>
      <div className="stack">
          <Pagination
            current={page} onCurrentChange={setPage}
            pageSize={size} onPageSizeChange={setSize}
            total={200}
            show-size-changer
            show-total
            show-quick-jumper
            pageSizeOptions={[10, 20, 50, 100]} />
          <p className="hint">当前：第 {{ page }} 页，每页 {{ size }} 条</p>
        </div>
    </>
  )
}`,
};
export const simpleCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Pagination } from 'yp-plus'

const page = ref(3)
const page2 = ref(5)
</script>

<template>
  <div class="stack">
    <YpPagination v-model:current="page" :total="120" simple />
    <YpPagination v-model:current="page2" :total="120" theme="simple" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Pagination } from 'yp-ui'

export default {
  data() {
    return {
    page: 3)
const page2 = ref(5,
    }
  },
}
</script>

<template>
  <div class="stack">
    <yp-pagination v-model:current="page" :total="120" simple />
    <yp-pagination v-model:current="page2" :total="120" theme="simple" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { Pagination } from 'yp-react'

export function Demo() {
  const [page, setPage] = useState(3)
const [page2, setPage2] = useState(5)
  return (
    <>
      <div className="stack">
          <Pagination current={page} onCurrentChange={setPage} total={120} simple />
          <Pagination current={page2} onCurrentChange={setPage2} total={120} theme="simple" />
        </div>
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Pagination } from 'yp-plus'

const page = ref(2)
</script>

<template>
  <div class="stack">
    <YpPagination v-model:current="page" :total="100" size="sm" background />
    <YpPagination v-model:current="page" :total="100" size="md" background />
    <YpPagination v-model:current="page" :total="100" size="lg" background />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Pagination } from 'yp-ui'

export default {
  data() {
    return {
    page: 2,
    }
  },
}
</script>

<template>
  <div class="stack">
    <yp-pagination v-model:current="page" :total="100" size="sm" background />
    <yp-pagination v-model:current="page" :total="100" size="md" background />
    <yp-pagination v-model:current="page" :total="100" size="lg" background />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { Pagination } from 'yp-react'

export function Demo() {
  const [page, setPage] = useState(2)
  return (
    <>
      <div className="stack">
          <Pagination current={page} onCurrentChange={setPage} total={100} size="sm" background />
          <Pagination current={page} onCurrentChange={setPage} total={100} size="md" background />
          <Pagination current={page} onCurrentChange={setPage} total={100} size="lg" background />
        </div>
    </>
  )
}`,
};
export const backgroundCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Pagination } from 'yp-plus'

const page = ref(5)
</script>

<template>
  <YpPagination
    v-model:current="page"
    :total="200"
    background
    :pager-count="9"
  />
</template>`,
  vue2: `<script>
import { Pagination } from 'yp-ui'

export default {
  data() {
    return {
    page: 5,
    }
  },
}
</script>

<template>
  <yp-pagination
    v-model:current="page"
    :total="200"
    background
    :pager-count="9"
  />
</template>`,
  react: `import { useState } from 'react'
import { Pagination } from 'yp-react'

export function Demo() {
  const [page, setPage] = useState(5)
  return (
    <>
      <Pagination
          current={page} onCurrentChange={setPage}
          total={200}
          background
          pagerCount={9} />
    </>
  )
}`,
};
export const hideCodes: DemoCodes = {
  vue3: `<script setup>
import { Pagination } from 'yp-plus'
</script>

<template>
  <div class="stack">
    <p class="hint">total=8、pageSize=10 → 仅一页，hideOnSinglePage 时隐藏</p>
    <YpPagination :total="8" :page-size="10" hide-on-single-page />
    <p class="hint">对比：不隐藏</p>
    <YpPagination :total="8" :page-size="10" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hint {
  color: var(--yp-color-text-secondary);
  font-size: 14px;
  margin: 0;
}
</style>`,
  vue2: `<script>
import { Pagination } from 'yp-ui'
</script>

<template>
  <div class="stack">
    <p class="hint">total=8、pageSize=10 → 仅一页，hideOnSinglePage 时隐藏</p>
    <yp-pagination :total="8" :page-size="10" hide-on-single-page />
    <p class="hint">对比：不隐藏</p>
    <yp-pagination :total="8" :page-size="10" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hint {
  color: var(--yp-color-text-secondary);
  font-size: 14px;
  margin: 0;
}
</style>`,
  react: `import { Pagination } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stack">
          <p className="hint">total=8、pageSize=10 → 仅一页，hideOnSinglePage 时隐藏</p>
          <Pagination total={8} pageSize={10} hide-on-single-page />
          <p className="hint">对比：不隐藏</p>
          <Pagination total={8} pageSize={10} />
        </div>
    </>
  )
}`,
};
export const disabledCodes: DemoCodes = {
  vue3: `<script setup>
import { Pagination } from 'yp-plus'
</script>

<template>
  <YpPagination
    :current="3"
    :total="200"
    disabled
    show-size-changer
    show-total
    show-quick-jumper
  />
</template>`,
  vue2: `<script>
import { Pagination } from 'yp-ui'
</script>

<template>
  <yp-pagination
    :current="3"
    :total="200"
    disabled
    show-size-changer
    show-total
    show-quick-jumper
  />
</template>`,
  react: `import { Pagination } from 'yp-react'

export function Demo() {
  return (
    <>
      <Pagination
          current={3}
          total={200}
          disabled
          show-size-changer
          show-total
          show-quick-jumper />
    </>
  )
}`,
};
