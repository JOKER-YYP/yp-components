import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Code } from 'yp-plus'

const snippet = \`function greet(name) { return 'Hello, ' + name
} greet('YP')\`;
</script>

<template><YpCode :code="snippet" language="javascript" copyable /></template>`,
  vue2: `<script>
import { Code } from 'yp-ui'

const snippet = \`function greet(name) { return 'Hello, ' + name
} greet('YP')\`;
</script>

<template><yp-code :code="snippet" language="javascript" copyable /></template>`,
  react: `import { Code } from 'yp-react'

export function Demo() {
  const snippet = \`function greet(name) { return 'Hello, ' + name
  } greet('YP')\`;
  return (
    <>
      <Code code={snippet} language="javascript" copyable />
    </>
  )
}`,
};

export const inlineCodes: DemoCodes = {
  vue3: `<script setup>
import { Code } from 'yp-plus'
</script>

<template>
  <p class="para">
    安装依赖后引入
    <YpCode inline code="import { Code } from 'yp-plus'" />
    ，即可使用行内代码样式（ <YpCode inline code="inline" /> 与 Ant/TD
    Typography <YpCode inline code="code" /> ）。
  </p>
</template>

<style scoped>
.para {
  margin: 0;
  line-height: 1.8;
  color: var(--yp-color-text, #141a22);
}
</style>`,
  vue2: `<script>
import { Code } from 'yp-ui'
</script>

<template>
  <p class="para">
    安装依赖后引入
    <yp-code inline code="import { Code } from 'yp-ui'" />
    ，即可使用行内代码样式（ <yp-code inline code="inline" /> 与 Ant/TD
    Typography <yp-code inline code="code" /> ）。
  </p>
</template>

<style scoped>
.para {
  margin: 0;
  line-height: 1.8;
  color: var(--yp-color-text, #141a22);
}
</style>`,
  react: `import { Code } from 'yp-react'

export function Demo() {
  return (
    <>
      <p className="para">
          安装依赖后引入
          <Code inline code="import { Code } from 'yp-plus'" />
          ，即可使用行内代码样式（ <Code inline code="inline" /> 与 Ant/TD
          Typography <Code inline code="code" /> ）。
        </p>
    </>
  )
}`,
};

export const lineNumbersCodes: DemoCodes = {
  vue3: `<script setup>
import { Code } from 'yp-plus'

const snippet = \`#include <iostream> int main { std::cout << "Hello, World!" << std::endl; return 0;
}\`;
</script>

<template>
  <YpCode :code="snippet" language="cpp" show-line-numbers copyable />
</template>`,
  vue2: `<script>
import { Code } from 'yp-ui'

const snippet = \`#include <iostream> int main { std::cout << "Hello, World!" << std::endl; return 0;
}\`;
</script>

<template>
  <yp-code :code="snippet" language="cpp" show-line-numbers copyable />
</template>`,
  react: `import { Code } from 'yp-react'

export function Demo() {
  const snippet = \`#include <iostream> int main { std::cout << "Hello, World!" << std::endl; return 0;
  }\`;
  return (
    <>
      <Code code={snippet} language="cpp" show-line-numbers copyable />
    </>
  )
}`,
};

export const wordWrapCodes: DemoCodes = {
  vue3: `<script setup>
import { Code } from 'yp-plus'

const snippet =
  "const veryLongVariableName = 'This is a very long string that would normally overflow the container and force horizontal scrolling without word-wrap enabled'";
</script>

<template><YpCode :code="snippet" language="javascript" word-wrap /></template>`,
  vue2: `<script>
import { Code } from 'yp-ui'

const snippet =
  "const veryLongVariableName = 'This is a very long string that would normally overflow the container and force horizontal scrolling without word-wrap enabled'";
</script>

<template><yp-code :code="snippet" language="javascript" word-wrap /></template>`,
  react: `import { Code } from 'yp-react'

export function Demo() {
  const snippet =
    "const veryLongVariableName = 'This is a very long string that would normally overflow the container and force horizontal scrolling without word-wrap enabled'";
  return (
    <>
      <Code code={snippet} language="javascript" word-wrap />
    </>
  )
}`,
};

export const editableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Code } from 'yp-plus'

const snippet = ref(\`function greet(name) {
  return 'Hello, ' + name
}
greet('YP')\`)
</script>

<template>
  <YpCode
    v-model:code="snippet"
    language="javascript"
    editable
    show-line-numbers
    copyable
    theme="dark"
    show-header
  />
</template>`,
  vue2: `<script>
import { Code } from 'yp-ui'

export default {
  components: { YpCode: Code },
  data() {
    return {
      snippet: \`function greet(name) {
  return 'Hello, ' + name
}
greet('YP')\`,
    }
  },
}
</script>

<template>
  <yp-code
    :code="snippet"
    language="javascript"
    editable
    show-line-numbers
    copyable
    theme="dark"
    show-header
    @update:code="snippet = $event"
  />
</template>`,
  react: `import { useState } from 'react'
import { Code } from 'yp-react'

export function Demo() {
  const [snippet, setSnippet] = useState(\`function greet(name) {
  return 'Hello, ' + name
}
greet('YP')\`)
  return (
    <Code
      code={snippet}
      language="javascript"
      editable
      showLineNumbers
      copyable
      theme="dark"
      showHeader
      onChange={setSnippet}
    />
  )
}`,
};

export const darkCodes: DemoCodes = {
  vue3: `<script setup>
import { Code } from 'yp-plus'

const snippet = \`function greet(name) {
  return 'Hello, ' + name
}
greet('YP')\`
</script>

<template>
  <YpCode
    :code="snippet"
    language="javascript"
    theme="dark"
    copyable
    show-header
  />
</template>`,
  vue2: `<script>
import { Code } from 'yp-ui'

const snippet = \`function greet(name) {
  return 'Hello, ' + name
}
greet('YP')\`
</script>

<template>
  <yp-code
    :code="snippet"
    language="javascript"
    theme="dark"
    copyable
    show-header
  />
</template>`,
  react: `import { Code } from 'yp-react'

export function Demo() {
  const snippet = \`function greet(name) {
    return 'Hello, ' + name
  }
  greet('YP')\`
  return (
    <Code
      code={snippet}
      language="javascript"
      theme="dark"
      copyable
      showHeader
    />
  )
}`,
};

export const headerCodes: DemoCodes = {
  vue3: `<script setup>
import { Code } from 'yp-plus'

const snippet = \`export function add(a: number, b: number) { return a + b
}\`;
</script>

<template>
  <YpCode
    :code="snippet"
    language="typescript"
    show-header
    :copyable="{ tooltips: ['复制代码', '已复制'] }"
  />
</template>`,
  vue2: `<script>
import { Code } from 'yp-ui'

const snippet = \`export function add(a: number, b: number) { return a + b
}\`;
</script>

<template>
  <yp-code
    :code="snippet"
    language="typescript"
    show-header
    :copyable="{ tooltips: ['复制代码', '已复制'] }"
  />
</template>`,
  react: `import { Code } from 'yp-react'

export function Demo() {
  const snippet = \`export function add(a: number, b: number) { return a + b
  }\`;
  return (
    <>
      <Code
          code={snippet}
          language="typescript"
          show-header
          copyable={{ tooltips: ['复制代码', '已复制'] }} />
    </>
  )
}`,
};
