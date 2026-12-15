import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { ColorPicker } from 'yp-plus'

const color = ref('#409EFF')
const empty = ref(null)
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">有默认值</span>
      <YpColorPicker v-model="color" show-text />
    </div>
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">无默认值</span>
      <YpColorPicker v-model="empty" />
    </div>
  </div>
</template>`,
  vue2: `<script>
import { ColorPicker } from 'yp-ui'

export default {
  data() {
    return {
    color: '#409EFF',
    empty: null,
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">有默认值</span>
      <yp-color-picker v-model="color" show-text />
    </div>
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">无默认值</span>
      <yp-color-picker v-model="empty" />
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { ColorPicker } from 'yp-react'

export function Demo() {
  const [color, setColor] = useState('#409EFF')
const [empty, setEmpty] = useState(null)
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <div style="display: flex; align-items: center; gap: 12px">
            <span style="font-size: 13px; color: var(--vp-c-text-2)">有默认值</span>
            <ColorPicker value={color} onChange={setcolor} show-text />
          </div>
          <div style="display: flex; align-items: center; gap: 12px">
            <span style="font-size: 13px; color: var(--vp-c-text-2)">无默认值</span>
            <ColorPicker value={empty} onChange={setempty} />
          </div>
        </div>
    </>
  )
}`,
};
export const alphaCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { ColorPicker } from 'yp-plus'

const color = ref('rgba(19, 206, 102, 0.8)')
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <YpColorPicker v-model="color" show-alpha show-text color-format="rgb" />
    <span style="font-size: 13px; color: var(--vp-c-text-2)">{{ color }}</span>
  </div>
</template>`,
  vue2: `<script>
import { ColorPicker } from 'yp-ui'

export default {
  data() {
    return {
    color: 'rgba(19, 206, 102, 0.8)',
    }
  },
}
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <yp-color-picker v-model="color" show-alpha show-text color-format="rgb" />
    <span style="font-size: 13px; color: var(--vp-c-text-2)">{{ color }}</span>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { ColorPicker } from 'yp-react'

export function Demo() {
  const [color, setColor] = useState('rgba(19, 206, 102, 0.8)
  ')
  return (
    <>
      <div style="display: flex; align-items: center; gap: 12px">
          <ColorPicker value={color} onChange={setcolor} show-alpha show-text colorFormat="rgb" />
          <span style="font-size: 13px; color: var(--vp-c-text-2)">{{ color }}</span>
        </div>
    </>
  )
}`,
};
export const predefineCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { ColorPicker } from 'yp-plus'

const color = ref('#ff4500')
const predefine = [ '#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#1e90ff', '#c71585', 'rgba(255, 69, 0, 0.68)',
]
</script>

<template>
  <YpColorPicker
    v-model="color"
    show-alpha
    show-preview
    :predefine="predefine"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { ColorPicker } from 'yp-ui'

const color = ref('#ff4500')
const predefine = [ '#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#1e90ff', '#c71585', 'rgba(255, 69, 0, 0.68)',
]
</script>

<template>
  <yp-color-picker
    v-model="color"
    show-alpha
    show-preview
    :predefine="predefine"
  />
</template>`,
  react: `import { useState } from 'react'
import { ColorPicker } from 'yp-react'

export function Demo() {
  const [color, setColor] = useState('#ff4500')
const predefine = [ '#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#1e90ff', '#c71585', 'rgba(255, 69, 0, 0.68)',
  ]
  return (
    <>
      <ColorPicker
          value={color} onChange={setcolor}
          show-alpha
          show-preview
          predefine={predefine} />
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { ColorPicker } from 'yp-plus'

const color = ref('#409EFF')
</script>

<template>
  <div style="display: flex; align-items: center; gap: 16px">
    <YpColorPicker v-model="color" size="lg" />
    <YpColorPicker v-model="color" />
    <YpColorPicker v-model="color" size="sm" />
  </div>
</template>`,
  vue2: `<script>
import { ColorPicker } from 'yp-ui'

export default {
  data() {
    return {
    color: '#409EFF',
    }
  },
}
</script>

<template>
  <div style="display: flex; align-items: center; gap: 16px">
    <yp-color-picker v-model="color" size="lg" />
    <yp-color-picker v-model="color" />
    <yp-color-picker v-model="color" size="sm" />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { ColorPicker } from 'yp-react'

export function Demo() {
  const [color, setColor] = useState('#409EFF')
  return (
    <>
      <div style="display: flex; align-items: center; gap: 16px">
          <ColorPicker value={color} onChange={setcolor} size="lg" />
          <ColorPicker value={color} onChange={setcolor} />
          <ColorPicker value={color} onChange={setcolor} size="sm" />
        </div>
    </>
  )
}`,
};
export const modesCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { ColorPicker } from 'yp-plus'

const color = ref('#18A058')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpColorPicker
      v-model="color"
      :modes="['hex', 'rgb', 'hsl', 'hsv']"
      show-alpha
      show-preview
      :actions="['clear', 'confirm']"
      :swatches="['#18A058', '#2080F0', '#F0A020', '#D03050']"
    />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      当前值：{{ color }}
    </div>
  </div>
</template>`,
  vue2: `<script>
import { ColorPicker } from 'yp-ui'

export default {
  data() {
    return {
    color: '#18A058',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <yp-color-picker
      v-model="color"
      :modes="['hex', 'rgb', 'hsl', 'hsv']"
      show-alpha
      show-preview
      :actions="['clear', 'confirm']"
      :swatches="['#18A058', '#2080F0', '#F0A020', '#D03050']"
    />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      当前值：{{ color }}
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { ColorPicker } from 'yp-react'

export function Demo() {
  const [color, setColor] = useState('#18A058')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 12px">
          <ColorPicker
            value={color} onChange={setcolor}
            modes={['hex', 'rgb', 'hsl', 'hsv']}
            show-alpha
            show-preview
            actions={['clear', 'confirm']}
            swatches={['#18A058', '#2080F0', '#F0A020', '#D03050']} />
          <div style="font-size: 13px; color: var(--vp-c-text-2)">
            当前值：{{ color }}
          </div>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { ColorPicker } from 'yp-plus'

const color = ref('#1a66ff')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">disabled</span>
      <YpColorPicker v-model="color" disabled show-text />
    </div>
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">borderless</span>
      <YpColorPicker v-model="color" borderless show-text />
    </div>
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">hover 触发</span>
      <YpColorPicker v-model="color" trigger="hover" />
    </div>
  </div>
</template>`,
  vue2: `<script>
import { ColorPicker } from 'yp-ui'

export default {
  data() {
    return {
    color: '#1a66ff',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">disabled</span>
      <yp-color-picker v-model="color" disabled show-text />
    </div>
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">borderless</span>
      <yp-color-picker v-model="color" borderless show-text />
    </div>
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">hover 触发</span>
      <yp-color-picker v-model="color" trigger="hover" />
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { ColorPicker } from 'yp-react'

export function Demo() {
  const [color, setColor] = useState('#1a66ff')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <div style="display: flex; align-items: center; gap: 12px">
            <span style="font-size: 13px; color: var(--vp-c-text-2)">disabled</span>
            <ColorPicker value={color} onChange={setcolor} disabled show-text />
          </div>
          <div style="display: flex; align-items: center; gap: 12px">
            <span style="font-size: 13px; color: var(--vp-c-text-2)">borderless</span>
            <ColorPicker value={color} onChange={setcolor} borderless show-text />
          </div>
          <div style="display: flex; align-items: center; gap: 12px">
            <span style="font-size: 13px; color: var(--vp-c-text-2)">hover 触发</span>
            <ColorPicker value={color} onChange={setcolor} trigger="hover" />
          </div>
        </div>
    </>
  )
}`,
};
