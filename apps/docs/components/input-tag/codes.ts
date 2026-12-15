import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputTag } from 'yp-plus'

const tags = ref(['Vue', 'React'])
</script>

<template><YpInputTag v-model="tags" style="max-width: 360px" /></template>`,
  vue2: `<script>
import { InputTag } from 'yp-ui'

export default {
  data() {
    return {
    tags: ['Vue', 'React'],
    }
  },
}
</script>

<template><yp-input-tag v-model="tags" style="max-width: 360px" /></template>`,
  react: `import { useState } from 'react'
import { InputTag } from 'yp-react'

export function Demo() {
  const [tags, setTags] = useState(['Vue', 'React'])
  return (
    <>
      <InputTag value={tags} onChange={settags} style={{ width: 360 }} />
    </>
  )
}`,
};
export const clearableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputTag } from 'yp-plus'

const tags = ref(['Vue', 'React', 'Angular'])
</script>

<template>
  <YpInputTag v-model="tags" clearable style="max-width: 360px" />
</template>`,
  vue2: `<script>
import { InputTag } from 'yp-ui'

export default {
  data() {
    return {
    tags: ['Vue', 'React', 'Angular'],
    }
  },
}
</script>

<template>
  <yp-input-tag v-model="tags" clearable style="max-width: 360px" />
</template>`,
  react: `import { useState } from 'react'
import { InputTag } from 'yp-react'

export function Demo() {
  const [tags, setTags] = useState(['Vue', 'React', 'Angular'])
  return (
    <>
      <InputTag value={tags} onChange={settags} clearable style={{ width: 360 }} />
    </>
  )
}`,
};
export const delimiterCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputTag } from 'yp-plus'

const tags = ref([])
</script>

<template>
  <YpInputTag
    v-model="tags"
    delimiter=","
    placeholder="用逗号或回车添加"
    style="max-width: 360px"
  />
</template>`,
  vue2: `<script>
import { InputTag } from 'yp-ui'

export default {
  data() {
    return {
    tags: [],
    }
  },
}
</script>

<template>
  <yp-input-tag
    v-model="tags"
    delimiter=","
    placeholder="用逗号或回车添加"
    style="max-width: 360px"
  />
</template>`,
  react: `import { useState } from 'react'
import { InputTag } from 'yp-react'

export function Demo() {
  const [tags, setTags] = useState([])
  return (
    <>
      <InputTag
          value={tags} onChange={settags}
          delimiter=","
          placeholder="用逗号或回车添加"
          style={{ width: 360 }} />
    </>
  )
}`,
};
export const collapseCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputTag } from 'yp-plus'

const tags = ref(['Vue', 'React', 'Angular', 'Svelte', 'Solid'])
</script>

<template>
  <YpInputTag
    v-model="tags"
    collapse-tags
    collapse-tags-tooltip
    :max-collapse-tags="2"
    clearable
    style="max-width: 360px"
  />
</template>`,
  vue2: `<script>
import { InputTag } from 'yp-ui'

export default {
  data() {
    return {
    tags: ['Vue', 'React', 'Angular', 'Svelte', 'Solid'],
    }
  },
}
</script>

<template>
  <yp-input-tag
    v-model="tags"
    collapse-tags
    collapse-tags-tooltip
    :max-collapse-tags="2"
    clearable
    style="max-width: 360px"
  />
</template>`,
  react: `import { useState } from 'react'
import { InputTag } from 'yp-react'

export function Demo() {
  const [tags, setTags] = useState(['Vue', 'React', 'Angular', 'Svelte', 'Solid'])
  return (
    <>
      <InputTag
          value={tags} onChange={settags}
          collapse-tags
          collapse-tags-tooltip
          maxCollapseTags={2}
          clearable
          style={{ width: 360 }} />
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputTag } from 'yp-plus'

const tags = ref(['A', 'B'])
</script>

<template>
  <YpInputTag v-model="tags" :max="3" style="max-width: 360px" />
</template>`,
  vue2: `<script>
import { InputTag } from 'yp-ui'

export default {
  data() {
    return {
    tags: ['A', 'B'],
    }
  },
}
</script>

<template>
  <yp-input-tag v-model="tags" :max="3" style="max-width: 360px" />
</template>`,
  react: `import { useState } from 'react'
import { InputTag } from 'yp-react'

export function Demo() {
  const [tags, setTags] = useState(['A', 'B'])
  return (
    <>
      <InputTag value={tags} onChange={settags} max={3} style={{ width: 360 }} />
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputTag } from 'yp-plus'

const tags = ref(['error'])
const tags2 = ref(['warning'])
</script>

<template>
  <div class="demo-col">
    <YpInputTag v-model="tags" status="error" style="max-width: 360px" />
    <YpInputTag v-model="tags2" status="warning" style="max-width: 360px" />
    <YpInputTag :model-value="['disabled']" disabled style="max-width: 360px" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { InputTag } from 'yp-ui'

export default {
  data() {
    return {
    tags: ['error'],
    tags2: ['warning'],
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-input-tag v-model="tags" status="error" style="max-width: 360px" />
    <yp-input-tag v-model="tags2" status="warning" style="max-width: 360px" />
    <yp-input-tag :model-value="['disabled']" disabled style="max-width: 360px" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { InputTag } from 'yp-react'

export function Demo() {
  const [tags, setTags] = useState(['error'])
const [tags2, setTags2] = useState(['warning'])
  return (
    <>
      <div className="demo-col">
          <InputTag value={tags} onChange={settags} status="error" style={{ width: 360 }} />
          <InputTag value={tags2} onChange={settags2} status="warning" style={{ width: 360 }} />
          <InputTag modelValue={['disabled']} disabled style={{ width: 360 }} />
        </div>
    </>
  )
}`,
};
