import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Card } from 'yp-plus'
</script>

<template>
  <YpCard title="卡片标题" style="max-width: 360px">
    卡片内容区域，可放置文字、表单、列表等任意内容。
  </YpCard>
</template>`,
  vue2: `<script>
import { Card } from 'yp-ui'
</script>

<template>
  <yp-card title="卡片标题" style="max-width: 360px">
    卡片内容区域，可放置文字、表单、列表等任意内容。
  </yp-card>
</template>`,
  react: `import { Card } from 'yp-react'

export function Demo() {
  return (
    <>
      <Card title="卡片标题" style={{ width: 360 }}>
          卡片内容区域，可放置文字、表单、列表等任意内容。
        </Card>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Card } from 'yp-plus'
</script>

<template>
  <YpCard title="可悬浮" hoverable style="max-width: 360px">
    <template #extra>
      <YpButton size= "sm"
variant="text">更多</YpButton>
    </template>
    hoverable / hoverShadow 时悬浮抬起。
  </YpCard>
</template>`,
  vue2: `<script>
import { Button, Card } from 'yp-ui'
</script>

<template>
  <yp-card title="可悬浮" hoverable style="max-width: 360px">
    <template #extra>
      <yp-button size= "sm"
variant="text">更多</yp-button>
    </template>
    hoverable / hoverShadow 时悬浮抬起。
  </yp-card>
</template>`,
  react: `import { Button, Card } from 'yp-react'

export function Demo() {
  return (
    <>
      <Card title="可悬浮" hoverable style={{ width: 360 }}>
          <>
            <Button size= "sm"
variant="text">更多</Button>
          </>
          hoverable / hoverShadow 时悬浮抬起。
        </Card>
    </>
  )
}`,
};

export const shadowCodes: DemoCodes = {
  vue3: `<script setup>
import { Card } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpCard title="always" shadow="always" style="width: 200px"
      >常显阴影</YpCard
    >
    <YpCard title="hover" shadow="hover" style="width: 200px">悬浮阴影</YpCard>
    <YpCard title="never" shadow="never" style="width: 200px">无阴影</YpCard>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Card } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-card title="always" shadow="always" style="width: 200px"
      >常显阴影</yp-card
    >
    <yp-card title="hover" shadow="hover" style="width: 200px">悬浮阴影</yp-card>
    <yp-card title="never" shadow="never" style="width: 200px">无阴影</yp-card>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
</style>`,
  react: `import { Card } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Card title="always" shadow="always" style={{ width: 200 }}
            >常显阴影</Card
          >
          <Card title="hover" shadow="hover" style={{ width: 200 }}>悬浮阴影</Card>
          <Card title="never" shadow="never" style={{ width: 200 }}>无阴影</Card>
        </div>
    </>
  )
}`,
};

export const footerCodes: DemoCodes = {
  vue3: `<script setup>
import { Card } from 'yp-plus'
</script>

<template>
  <YpCard title="带页脚" footer="页脚说明文字" style="max-width: 360px">
    可通过 footer 属性或 #footer 插槽配置页脚（EP / Naive / TD）。
  </YpCard>
</template>`,
  vue2: `<script>
import { Card } from 'yp-ui'
</script>

<template>
  <yp-card title="带页脚" footer="页脚说明文字" style="max-width: 360px">
    可通过 footer 属性或 #footer 插槽配置页脚（EP / Naive / TD）。
  </yp-card>
</template>`,
  react: `import { Card } from 'yp-react'

export function Demo() {
  return (
    <>
      <Card title="带页脚" footer="页脚说明文字" style={{ width: 360 }}>
          可通过 footer 属性或 #footer 插槽配置页脚（EP / Naive / TD）。
        </Card>
    </>
  )
}`,
};

export const loadingCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Card } from 'yp-plus'

const loading = ref(true)
</script>

<template>
  <div class="demo-col">
    <YpButton size="sm" @click="loading = !loading">
      {{ loading ? "显示内容" : "显示骨架" }}
    </YpButton>
    <YpCard title="加载中" :loading="loading" style="width: 360px">
      <p style="margin: 0 0 8px">数据就绪后展示的正文内容。</p>
      <p style="margin: 0 0 8px">
        骨架叠加在内容之上，切换 loading 时卡片宽高保持一致。
      </p>
      <p style="margin: 0">可放置多行文案、列表或表单字段。</p>
    </YpCard>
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
import { Button, Card } from 'yp-ui'

export default {
  data() {
    return {
    loading: true,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-button size="sm" @click="loading = !loading">
      {{ loading ? "显示内容" : "显示骨架" }}
    </yp-button>
    <yp-card title="加载中" :loading="loading" style="width: 360px">
      <p style="margin: 0 0 8px">数据就绪后展示的正文内容。</p>
      <p style="margin: 0 0 8px">
        骨架叠加在内容之上，切换 loading 时卡片宽高保持一致。
      </p>
      <p style="margin: 0">可放置多行文案、列表或表单字段。</p>
    </yp-card>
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
import { Button, Card } from 'yp-react'

export function Demo() {
  const [loading, setLoading] = useState(true)
  return (
    <>
      <div className="demo-col">
          <Button size="sm" onClick={() => { loading = !loading }}>
            {{ loading ? "显示内容" : "显示骨架" }}
          </Button>
          <Card title="加载中" loading={loading} style={{ width: 360 }}>
            <p style="margin: 0 0 8px">数据就绪后展示的正文内容。</p>
            <p style="margin: 0 0 8px">
              骨架叠加在内容之上，切换 loading 时卡片宽高保持一致。
            </p>
            <p style="margin: 0">可放置多行文案、列表或表单字段。</p>
          </Card>
        </div>
    </>
  )
}`,
};

export const coverCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Card } from 'yp-plus'
</script>

<template>
  <YpCard
    title="封面卡片"
    subtitle="Europe Street beat"
    description="www.example.com"
    hoverable
    style="max-width: 280px"
  >
    <template #cover>
      <img
        src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
        alt="cover"
        style="width: 100%; display: block"
      />
    </template>
    <template #actions>
      <YpButton class="yp-card__action" size= "sm"
variant="text">设置</YpButton>
      <YpButton class="yp-card__action" size= "sm"
variant="text">编辑</YpButton>
      <YpButton class="yp-card__action" size= "sm"
variant="text">更多</YpButton>
    </template>
  </YpCard>
</template>`,
  vue2: `<script>
import { Button, Card } from 'yp-ui'
</script>

<template>
  <yp-card
    title="封面卡片"
    subtitle="Europe Street beat"
    description="www.example.com"
    hoverable
    style="max-width: 280px"
  >
    <template #cover>
      <img
        src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
        alt="cover"
        style="width: 100%; display: block"
      />
    </template>
    <template #actions>
      <yp-button class="yp-card__action" size= "sm"
variant="text">设置</yp-button>
      <yp-button class="yp-card__action" size= "sm"
variant="text">编辑</yp-button>
      <yp-button class="yp-card__action" size= "sm"
variant="text">更多</yp-button>
    </template>
  </yp-card>
</template>`,
  react: `import { Button, Card } from 'yp-react'

export function Demo() {
  return (
    <>
      <Card
          title="封面卡片"
          subtitle="Europe Street beat"
          description="www.example.com"
          hoverable
          style={{ width: 280 }}
        >
          <>
            <img
              src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
              alt="cover"
              style="width: 100%; display: block"
            />
          </>
          <>
            <Button className="yp-card__action" size= "sm"
variant="text">设置</Button>
            <Button className="yp-card__action" size= "sm"
variant="text">编辑</Button>
            <Button className="yp-card__action" size= "sm"
variant="text">更多</Button>
          </>
        </Card>
    </>
  )
}`,
};

export const segmentedCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Card } from 'yp-plus'

const visible = ref(true)
</script>

<template>
  <YpCard
    v-if="visible"
    title="分段与可关闭"
    closable
    :header-bordered="false"
    :segmented="{ content: true, footer: 'soft', action: true }"
    style="max-width: 400px"
    @close="visible = false"
  >
    <template #extra>Extra</template> Naive segmented：content / footer / action
    可分段或 soft。 <template #footer>Footer</template>
    <template #action>
      <YpButton size= "sm"
variant="outline">取消</YpButton>
      <YpButton size="sm">操作</YpButton>
    </template>
  </YpCard>
  <YpButton v-else size="sm" @click="visible = true">重新打开</YpButton>
</template>`,
  vue2: `<script>
import { Button, Card } from 'yp-ui'

export default {
  data() {
    return {
    visible: true,
    }
  },
}
</script>

<template>
  <yp-card
    v-if="visible"
    title="分段与可关闭"
    closable
    :header-bordered="false"
    :segmented="{ content: true, footer: 'soft', action: true }"
    style="max-width: 400px"
    @close="visible = false"
  >
    <template #extra>Extra</template> Naive segmented：content / footer / action
    可分段或 soft。 <template #footer>Footer</template>
    <template #action>
      <yp-button size= "sm"
variant="outline">取消</yp-button>
      <yp-button size="sm">操作</yp-button>
    </template>
  </yp-card>
  <yp-button v-else size="sm" @click="visible = true">重新打开</yp-button>
</template>`,
  react: `import { useState } from 'react'
import { Button, Card } from 'yp-react'

export function Demo() {
  const [visible, setVisible] = useState(true)
  return (
    <>
      <Card
          vIf="visible"
          title="分段与可关闭"
          closable
          headerBordered={false}
          segmented={{ content: true, footer: 'soft', action: true }}
          style={{ width: 400 }}
          onClose={() => { visible = false }}
        >
          <>Extra</> Naive segmented：content / footer / action
          可分段或 soft。 <>Footer</>
          <>
            <Button size= "sm"
variant="outline">取消</Button>
            <Button size="sm">操作</Button>
          </>
        </Card>
        <Button size="sm" onClick={() => { visible = true }}>重新打开</Button>
    </>
  )
}`,
};

export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Card } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpCard title="Small" size="small" style="width: 200px">小尺寸</YpCard>
    <YpCard title="Medium" size="medium" style="width: 200px">默认</YpCard>
    <YpCard title="Large" size="large" style="width: 200px">大尺寸</YpCard>
    <YpCard title="Inner" type="inner" style="width: 200px">Ant inner</YpCard>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Card } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-card title="Small" size="small" style="width: 200px">小尺寸</yp-card>
    <yp-card title="Medium" size="medium" style="width: 200px">默认</yp-card>
    <yp-card title="Large" size="large" style="width: 200px">大尺寸</yp-card>
    <yp-card title="Inner" type="inner" style="width: 200px">Ant inner</yp-card>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
</style>`,
  react: `import { Card } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Card title="Small" size="small" style={{ width: 200 }}>小尺寸</Card>
          <Card title="Medium" size="medium" style={{ width: 200 }}>默认</Card>
          <Card title="Large" size="large" style={{ width: 200 }}>大尺寸</Card>
          <Card title="Inner" type="inner" style={{ width: 200 }}>Ant inner</Card>
        </div>
    </>
  )
}`,
};
