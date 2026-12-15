import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Col, Row, YpCol, YpRow } from 'yp-plus'
</script>

<template>
  <!-- 图二：以 12 份示意（底层仍为 24 栅格，span = 单位 × 2） -->
  <div class="grid-demo">
    <YpRow>
      <YpCol v-for="i in 12" :key="'a' + i" :span="2"><div>1</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol v-for="i in 6" :key="'b' + i" :span="4"><div>2</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol v-for="i in 4" :key="'c' + i" :span="6"><div>3</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol v-for="i in 3" :key="'d' + i" :span="8"><div>4</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol v-for="i in 2" :key="'e' + i" :span="12"><div>6</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :span="24"><div>12</div></YpCol>
    </YpRow>
  </div>
</template>`,
  vue2: `<script>
import { Col, Row, YpCol, YpRow } from 'yp-ui'
</script>

<template>
  <!-- 图二：以 12 份示意（底层仍为 24 栅格，span = 单位 × 2） -->
  <div class="grid-demo">
    <yp-row>
      <yp-col v-for="i in 12" :key="'a' + i" :span="2"><div>1</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col v-for="i in 6" :key="'b' + i" :span="4"><div>2</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col v-for="i in 4" :key="'c' + i" :span="6"><div>3</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col v-for="i in 3" :key="'d' + i" :span="8"><div>4</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col v-for="i in 2" :key="'e' + i" :span="12"><div>6</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col :span="24"><div>12</div></yp-col>
    </yp-row>
  </div>
</template>`,
  react: `import { Col, Row, YpCol, YpRow } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="grid-demo">
          <Row>
            <Col vFor="i in 12" key={'a' + i} span={2}><div>1</div></Col>
          </Row>
          <Row>
            <Col vFor="i in 6" key={'b' + i} span={4}><div>2</div></Col>
          </Row>
          <Row>
            <Col vFor="i in 4" key={'c' + i} span={6}><div>3</div></Col>
          </Row>
          <Row>
            <Col vFor="i in 3" key={'d' + i} span={8}><div>4</div></Col>
          </Row>
          <Row>
            <Col vFor="i in 2" key={'e' + i} span={12}><div>6</div></Col>
          </Row>
          <Row>
            <Col span={24}><div>12</div></Col>
          </Row>
        </div>
    </>
  )
}`,
};

export const gutterCodes: DemoCodes = {
  vue3: `<script setup>
import { Col, Row, YpCol, YpRow } from 'yp-plus'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label">水平 gutter 为固定值</span>
    <YpRow :gutter="16">
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
    </YpRow>
    <span class="grid-demo__label">水平 gutter 为响应式</span>
    <YpRow :gutter="{ xs: 8, sm: 16, md: 24, lg: 32, xl: 32, xxl: 40 }">
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
      <YpCol :span="3"><div>col-3</div></YpCol>
    </YpRow>
    <span class="grid-demo__label">水平和垂直 gutter 均为固定值</span>
    <YpRow :gutter="[16, 24]">
      <YpCol v-for="i in 8" :key="i" :span="3"><div>col-3</div></YpCol>
    </YpRow>
    <span class="grid-demo__label">水平 gutter 响应式，垂直 gutter 固定值</span>
    <YpRow :gutter="[{ xs: 8, sm: 16, md: 24, lg: 32 }, 24]">
      <YpCol v-for="i in 8" :key="'rv' + i" :span="3"><div>col-3</div></YpCol>
    </YpRow>
  </div>
</template>`,
  vue2: `<script>
import { Col, Row, YpCol, YpRow } from 'yp-ui'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label">水平 gutter 为固定值</span>
    <yp-row :gutter="16">
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
    </yp-row>
    <span class="grid-demo__label">水平 gutter 为响应式</span>
    <yp-row :gutter="{ xs: 8, sm: 16, md: 24, lg: 32, xl: 32, xxl: 40 }">
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
      <yp-col :span="3"><div>col-3</div></yp-col>
    </yp-row>
    <span class="grid-demo__label">水平和垂直 gutter 均为固定值</span>
    <yp-row :gutter="[16, 24]">
      <yp-col v-for="i in 8" :key="i" :span="3"><div>col-3</div></yp-col>
    </yp-row>
    <span class="grid-demo__label">水平 gutter 响应式，垂直 gutter 固定值</span>
    <yp-row :gutter="[{ xs: 8, sm: 16, md: 24, lg: 32 }, 24]">
      <yp-col v-for="i in 8" :key="'rv' + i" :span="3"><div>col-3</div></yp-col>
    </yp-row>
  </div>
</template>`,
  react: `import { Col, Row, YpCol, YpRow } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="grid-demo">
          <span className="grid-demo__label">水平 gutter 为固定值</span>
          <Row gutter={16}>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
          </Row>
          <span className="grid-demo__label">水平 gutter 为响应式</span>
          <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32, xl: 32, xxl: 40 }}>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
            <Col span={3}><div>col-3</div></Col>
          </Row>
          <span className="grid-demo__label">水平和垂直 gutter 均为固定值</span>
          <Row gutter={[16, 24]}>
            <Col vFor="i in 8" key={i} span={3}><div>col-3</div></Col>
          </Row>
          <span className="grid-demo__label">水平 gutter 响应式，垂直 gutter 固定值</span>
          <Row gutter={[{ xs: 8, sm: 16, md: 24, lg: 32 }, 24]}>
            <Col vFor="i in 8" key={'rv' + i} span={3}><div>col-3</div></Col>
          </Row>
        </div>
    </>
  )
}`,
};

export const offsetCodes: DemoCodes = {
  vue3: `<script setup>
import { Col, Row, YpCol, YpRow } from 'yp-plus'
</script>

<template>
  <div class="grid-demo">
    <YpRow>
      <YpCol :span="4"><div>col-4</div></YpCol>
      <YpCol :span="4" :offset="4"><div>col-4 col-offset-4</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :span="3" :offset="3"><div>col-3 col-offset-3</div></YpCol>
      <YpCol :span="3" :offset="3"><div>col-3 col-offset-3</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :span="6" :offset="3"><div>col-6 col-offset-3</div></YpCol>
    </YpRow>
  </div>
</template>`,
  vue2: `<script>
import { Col, Row, YpCol, YpRow } from 'yp-ui'
</script>

<template>
  <div class="grid-demo">
    <yp-row>
      <yp-col :span="4"><div>col-4</div></yp-col>
      <yp-col :span="4" :offset="4"><div>col-4 col-offset-4</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col :span="3" :offset="3"><div>col-3 col-offset-3</div></yp-col>
      <yp-col :span="3" :offset="3"><div>col-3 col-offset-3</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col :span="6" :offset="3"><div>col-6 col-offset-3</div></yp-col>
    </yp-row>
  </div>
</template>`,
  react: `import { Col, Row, YpCol, YpRow } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="grid-demo">
          <Row>
            <Col span={4}><div>col-4</div></Col>
            <Col span={4} offset={4}><div>col-4 col-offset-4</div></Col>
          </Row>
          <Row>
            <Col span={3} offset={3}><div>col-3 col-offset-3</div></Col>
            <Col span={3} offset={3}><div>col-3 col-offset-3</div></Col>
          </Row>
          <Row>
            <Col span={6} offset={3}><div>col-6 col-offset-3</div></Col>
          </Row>
        </div>
    </>
  )
}`,
};

export const orderCodes: DemoCodes = {
  vue3: `<script setup>
import { Col, Row, YpCol, YpRow } from 'yp-plus'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label">通过 order / push / pull 调整视觉顺序</span>
    <YpRow>
      <YpCol :span="3" :order="4"><div>1 order-4</div></YpCol>
      <YpCol :span="3" :order="3"><div>2 order-3</div></YpCol>
      <YpCol :span="3" :order="2"><div>3 order-2</div></YpCol>
      <YpCol :span="3" :order="1"><div>4 order-1</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :span="9" :push="3"><div>col-9 push-3</div></YpCol>
      <YpCol :span="3" :pull="9"><div>col-3 pull-9</div></YpCol>
    </YpRow>
  </div>
</template>`,
  vue2: `<script>
import { Col, Row, YpCol, YpRow } from 'yp-ui'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label">通过 order / push / pull 调整视觉顺序</span>
    <yp-row>
      <yp-col :span="3" :order="4"><div>1 order-4</div></yp-col>
      <yp-col :span="3" :order="3"><div>2 order-3</div></yp-col>
      <yp-col :span="3" :order="2"><div>3 order-2</div></yp-col>
      <yp-col :span="3" :order="1"><div>4 order-1</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col :span="9" :push="3"><div>col-9 push-3</div></yp-col>
      <yp-col :span="3" :pull="9"><div>col-3 pull-9</div></yp-col>
    </yp-row>
  </div>
</template>`,
  react: `import { Col, Row, YpCol, YpRow } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="grid-demo">
          <span className="grid-demo__label">通过 order / push / pull 调整视觉顺序</span>
          <Row>
            <Col span={3} order={4}><div>1 order-4</div></Col>
            <Col span={3} order={3}><div>2 order-3</div></Col>
            <Col span={3} order={2}><div>3 order-2</div></Col>
            <Col span={3} order={1}><div>4 order-1</div></Col>
          </Row>
          <Row>
            <Col span={9} push={3}><div>col-9 push-3</div></Col>
            <Col span={3} pull={9}><div>col-3 pull-9</div></Col>
          </Row>
        </div>
    </>
  )
}`,
};

export const alignCodes: DemoCodes = {
  vue3: `<script setup>
import { Col, Row, YpCol, YpRow } from 'yp-plus'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label"
      >水平分布：start / center / end / space-between / space-around</span
    >
    <div class="align-box">
      <YpRow justify="center">
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
      </YpRow>
    </div>
    <div class="align-box">
      <YpRow justify="space-between">
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
      </YpRow>
    </div>
    <div class="align-box">
      <YpRow justify="space-around">
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
        <YpCol :span="2"><div>col-2</div></YpCol>
      </YpRow>
    </div>
    <span class="grid-demo__label">垂直对齐：top / middle / bottom</span>
    <div class="align-box" style="min-height: 100px">
      <YpRow align="middle" style="min-height: 100px">
        <YpCol :span="4"><div class="grid-cell--tall">col-4</div></YpCol>
        <YpCol :span="4"><div>col-4</div></YpCol>
        <YpCol :span="4"><div>col-4</div></YpCol>
      </YpRow>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Col, Row, YpCol, YpRow } from 'yp-ui'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label"
      >水平分布：start / center / end / space-between / space-around</span
    >
    <div class="align-box">
      <yp-row justify="center">
        <yp-col :span="2"><div>col-2</div></yp-col>
        <yp-col :span="2"><div>col-2</div></yp-col>
        <yp-col :span="2"><div>col-2</div></yp-col>
        <yp-col :span="2"><div>col-2</div></yp-col>
      </yp-row>
    </div>
    <div class="align-box">
      <yp-row justify="space-between">
        <yp-col :span="2"><div>col-2</div></yp-col>
        <yp-col :span="2"><div>col-2</div></yp-col>
        <yp-col :span="2"><div>col-2</div></yp-col>
        <yp-col :span="2"><div>col-2</div></yp-col>
      </yp-row>
    </div>
    <div class="align-box">
      <yp-row justify="space-around">
        <yp-col :span="2"><div>col-2</div></yp-col>
        <yp-col :span="2"><div>col-2</div></yp-col>
        <yp-col :span="2"><div>col-2</div></yp-col>
        <yp-col :span="2"><div>col-2</div></yp-col>
      </yp-row>
    </div>
    <span class="grid-demo__label">垂直对齐：top / middle / bottom</span>
    <div class="align-box" style="min-height: 100px">
      <yp-row align="middle" style="min-height: 100px">
        <yp-col :span="4"><div class="grid-cell--tall">col-4</div></yp-col>
        <yp-col :span="4"><div>col-4</div></yp-col>
        <yp-col :span="4"><div>col-4</div></yp-col>
      </yp-row>
    </div>
  </div>
</template>`,
  react: `import { Col, Row, YpCol, YpRow } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="grid-demo">
          <span className="grid-demo__label"
            >水平分布：start / center / end / space-between / space-around</span
          >
          <div className="align-box">
            <Row justify="center">
              <Col span={2}><div>col-2</div></Col>
              <Col span={2}><div>col-2</div></Col>
              <Col span={2}><div>col-2</div></Col>
              <Col span={2}><div>col-2</div></Col>
            </Row>
          </div>
          <div className="align-box">
            <Row justify="space-between">
              <Col span={2}><div>col-2</div></Col>
              <Col span={2}><div>col-2</div></Col>
              <Col span={2}><div>col-2</div></Col>
              <Col span={2}><div>col-2</div></Col>
            </Row>
          </div>
          <div className="align-box">
            <Row justify="space-around">
              <Col span={2}><div>col-2</div></Col>
              <Col span={2}><div>col-2</div></Col>
              <Col span={2}><div>col-2</div></Col>
              <Col span={2}><div>col-2</div></Col>
            </Row>
          </div>
          <span className="grid-demo__label">垂直对齐：top / middle / bottom</span>
          <div className="align-box" style="min-height: 100px">
            <Row align="middle" style="min-height: 100px">
              <Col span={4}><div className="grid-cell--tall">col-4</div></Col>
              <Col span={4}><div>col-4</div></Col>
              <Col span={4}><div>col-4</div></Col>
            </Row>
          </div>
        </div>
    </>
  )
}`,
};

export const flexCodes: DemoCodes = {
  vue3: `<script setup>
import { Col, Row, YpCol, YpRow } from 'yp-plus'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label">flex 为数字 / auto / 固定宽度</span>
    <YpRow>
      <YpCol flex="100px"><div>100px</div></YpCol>
      <YpCol flex="auto"><div>auto</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol :flex="2"><div>2 / 5</div></YpCol>
      <YpCol :flex="3"><div>3 / 5</div></YpCol>
    </YpRow>
    <YpRow>
      <YpCol flex="1 1 200px"><div>1 1 200px</div></YpCol>
      <YpCol flex="0 1 300px"><div>0 1 300px</div></YpCol>
    </YpRow>
  </div>
</template>`,
  vue2: `<script>
import { Col, Row, YpCol, YpRow } from 'yp-ui'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label">flex 为数字 / auto / 固定宽度</span>
    <yp-row>
      <yp-col flex="100px"><div>100px</div></yp-col>
      <yp-col flex="auto"><div>auto</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col :flex="2"><div>2 / 5</div></yp-col>
      <yp-col :flex="3"><div>3 / 5</div></yp-col>
    </yp-row>
    <yp-row>
      <yp-col flex="1 1 200px"><div>1 1 200px</div></yp-col>
      <yp-col flex="0 1 300px"><div>0 1 300px</div></yp-col>
    </yp-row>
  </div>
</template>`,
  react: `import { Col, Row, YpCol, YpRow } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="grid-demo">
          <span className="grid-demo__label">flex 为数字 / auto / 固定宽度</span>
          <Row>
            <Col flex="100px"><div>100px</div></Col>
            <Col flex="auto"><div>auto</div></Col>
          </Row>
          <Row>
            <Col flex={2}><div>2 / 5</div></Col>
            <Col flex={3}><div>3 / 5</div></Col>
          </Row>
          <Row>
            <Col flex="1 1 200px"><div>1 1 200px</div></Col>
            <Col flex="0 1 300px"><div>0 1 300px</div></Col>
          </Row>
        </div>
    </>
  )
}`,
};

export const responsiveCodes: DemoCodes = {
  vue3: `<script setup>
import { Col, Row, YpCol, YpRow } from 'yp-plus'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label">宽度响应式</span>
    <YpRow>
      <YpCol :xs="2" :sm="4" :md="6" :lg="8" :xl="10"><div>Col</div></YpCol>
      <YpCol :xs="10" :sm="8" :md="6" :lg="4" :xl="2"><div>Col</div></YpCol>
    </YpRow>
    <span class="grid-demo__label"
      >其他属性响应式（span / offset / order / pull / push）</span
    >
    <YpRow>
      <YpCol
        :xs="{ offset: 0, span: 3 }"
        :sm="{ offset: 2, span: 3 }"
        :md="{ offset: 4, span: 3 }"
        :lg="{ offset: 6, span: 3 }"
        :xl="{ offset: 8, span: 3 }"
      >
        <div>Col</div>
      </YpCol>
    </YpRow>
  </div>
</template>`,
  vue2: `<script>
import { Col, Row, YpCol, YpRow } from 'yp-ui'
</script>

<template>
  <div class="grid-demo">
    <span class="grid-demo__label">宽度响应式</span>
    <yp-row>
      <yp-col :xs="2" :sm="4" :md="6" :lg="8" :xl="10"><div>Col</div></yp-col>
      <yp-col :xs="10" :sm="8" :md="6" :lg="4" :xl="2"><div>Col</div></yp-col>
    </yp-row>
    <span class="grid-demo__label"
      >其他属性响应式（span / offset / order / pull / push）</span
    >
    <yp-row>
      <yp-col
        :xs="{ offset: 0, span: 3 }"
        :sm="{ offset: 2, span: 3 }"
        :md="{ offset: 4, span: 3 }"
        :lg="{ offset: 6, span: 3 }"
        :xl="{ offset: 8, span: 3 }"
      >
        <div>Col</div>
      </yp-col>
    </yp-row>
  </div>
</template>`,
  react: `import { Col, Row, YpCol, YpRow } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="grid-demo">
          <span className="grid-demo__label">宽度响应式</span>
          <Row>
            <Col xs={2} sm={4} md={6} lg={8} xl={10}><div>Col</div></Col>
            <Col xs={10} sm={8} md={6} lg={4} xl={2}><div>Col</div></Col>
          </Row>
          <span className="grid-demo__label"
            >其他属性响应式（span / offset / order / pull / push）</span
          >
          <Row>
            <Col
              xs={{ offset: 0, span: 3 }}
              sm={{ offset: 2, span: 3 }}
              md={{ offset: 4, span: 3 }}
              lg={{ offset: 6, span: 3 }}
              xl={{ offset: 8, span: 3 }}
            >
              <div>Col</div>
            </Col>
          </Row>
        </div>
    </>
  )
}`,
};
