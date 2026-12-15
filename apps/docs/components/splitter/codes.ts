import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Splitter } from 'yp-plus'
</script>

<template>
  <YpSplitter :default-size="200" style="height: 200px">
    <template #first> <div class="pane pane--a">左侧面板</div> </template>
    <template #second> <div class="pane pane--b">右侧面板</div> </template>
  </YpSplitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 8%,
    transparent
  );
}
.pane--b {
  background: color-mix(
    in srgb,
    var(--yp-color-success, #52c41a) 8%,
    transparent
  );
}
</style>`,
  vue2: `<script>
import { Splitter } from 'yp-ui'
</script>

<template>
  <yp-splitter :default-size="200" style="height: 200px">
    <template #first> <div class="pane pane--a">左侧面板</div> </template>
    <template #second> <div class="pane pane--b">右侧面板</div> </template>
  </yp-splitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 8%,
    transparent
  );
}
.pane--b {
  background: color-mix(
    in srgb,
    var(--yp-color-success, #52c41a) 8%,
    transparent
  );
}
</style>`,
  react: `import { Splitter } from 'yp-react'

export function Demo() {
  return (
    <>
      <Splitter defaultSize={200} style="height: 200px">
          <> <div className="pane pane--a">左侧面板</div> </>
          <> <div className="pane pane--b">右侧面板</div> </>
        </Splitter>
    </>
  )
}`,
};

export const verticalCodes: DemoCodes = {
  vue3: `<script setup>
import { Splitter } from 'yp-plus'
</script>

<template>
  <YpSplitter layout="vertical" :default-size="96" style="height: 240px">
    <template #first> <div class="pane pane--a">上方</div> </template>
    <template #second> <div class="pane pane--b">下方</div> </template>
  </YpSplitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-warning, #faad14) 12%,
    transparent
  );
}
.pane--b {
  background: color-mix(in srgb, var(--yp-color-info, #1677ff) 8%, transparent);
}
</style>`,
  vue2: `<script>
import { Splitter } from 'yp-ui'
</script>

<template>
  <yp-splitter layout="vertical" :default-size="96" style="height: 240px">
    <template #first> <div class="pane pane--a">上方</div> </template>
    <template #second> <div class="pane pane--b">下方</div> </template>
  </yp-splitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-warning, #faad14) 12%,
    transparent
  );
}
.pane--b {
  background: color-mix(in srgb, var(--yp-color-info, #1677ff) 8%, transparent);
}
</style>`,
  react: `import { Splitter } from 'yp-react'

export function Demo() {
  return (
    <>
      <Splitter layout="vertical" defaultSize={96} style="height: 240px">
          <> <div className="pane pane--a">上方</div> </>
          <> <div className="pane pane--b">下方</div> </>
        </Splitter>
    </>
  )
}`,
};

export const panelsCodes: DemoCodes = {
  vue3: `<script setup>
import { Splitter, SplitterPanel } from 'yp-plus'
</script>

<template>
  <YpSplitter style="height: 200px">
    <YpSplitterPanel :default-size="160" :min="80" :max="280">
      <div class="pane pane--a">Panel A</div>
    </YpSplitterPanel>
    <YpSplitterPanel :min="100">
      <div class="pane pane--b">Panel B</div>
    </YpSplitterPanel>
    <YpSplitterPanel :default-size="140" :min="80">
      <div class="pane pane--c">Panel C</div>
    </YpSplitterPanel>
  </YpSplitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 8%,
    transparent
  );
}
.pane--b {
  background: color-mix(
    in srgb,
    var(--yp-color-success, #52c41a) 8%,
    transparent
  );
}
.pane--c {
  background: color-mix(
    in srgb,
    var(--yp-color-warning, #faad14) 12%,
    transparent
  );
}
</style>`,
  vue2: `<script>
import { Splitter, SplitterPanel } from 'yp-ui'
</script>

<template>
  <yp-splitter style="height: 200px">
    <yp-splitter-panel :default-size="160" :min="80" :max="280">
      <div class="pane pane--a">Panel A</div>
    </yp-splitter-panel>
    <yp-splitter-panel :min="100">
      <div class="pane pane--b">Panel B</div>
    </yp-splitter-panel>
    <yp-splitter-panel :default-size="140" :min="80">
      <div class="pane pane--c">Panel C</div>
    </yp-splitter-panel>
  </yp-splitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 8%,
    transparent
  );
}
.pane--b {
  background: color-mix(
    in srgb,
    var(--yp-color-success, #52c41a) 8%,
    transparent
  );
}
.pane--c {
  background: color-mix(
    in srgb,
    var(--yp-color-warning, #faad14) 12%,
    transparent
  );
}
</style>`,
  react: `import { Splitter, SplitterPanel } from 'yp-react'

export function Demo() {
  return (
    <>
      <Splitter style="height: 200px">
          <SplitterPanel defaultSize={160} min={80} max={280}>
            <div className="pane pane--a">Panel A</div>
          </SplitterPanel>
          <SplitterPanel min={100}>
            <div className="pane pane--b">Panel B</div>
          </SplitterPanel>
          <SplitterPanel defaultSize={140} min={80}>
            <div className="pane pane--c">Panel C</div>
          </SplitterPanel>
        </Splitter>
    </>
  )
}`,
};

export const collapsibleCodes: DemoCodes = {
  vue3: `<script setup>
import { Splitter, SplitterPanel } from 'yp-plus'
</script>

<template>
  <YpSplitter style="height: 200px">
    <YpSplitterPanel :default-size="180" collapsible>
      <div class="pane pane--a">可折叠左侧（悬停分隔条）</div>
    </YpSplitterPanel>
    <YpSplitterPanel :min="120">
      <div class="pane pane--b">右侧</div>
    </YpSplitterPanel>
  </YpSplitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 8%,
    transparent
  );
}
.pane--b {
  background: color-mix(
    in srgb,
    var(--yp-color-success, #52c41a) 8%,
    transparent
  );
}
</style>`,
  vue2: `<script>
import { Splitter, SplitterPanel } from 'yp-ui'
</script>

<template>
  <yp-splitter style="height: 200px">
    <yp-splitter-panel :default-size="180" collapsible>
      <div class="pane pane--a">可折叠左侧（悬停分隔条）</div>
    </yp-splitter-panel>
    <yp-splitter-panel :min="120">
      <div class="pane pane--b">右侧</div>
    </yp-splitter-panel>
  </yp-splitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 8%,
    transparent
  );
}
.pane--b {
  background: color-mix(
    in srgb,
    var(--yp-color-success, #52c41a) 8%,
    transparent
  );
}
</style>`,
  react: `import { Splitter, SplitterPanel } from 'yp-react'

export function Demo() {
  return (
    <>
      <Splitter style="height: 200px">
          <SplitterPanel defaultSize={180} collapsible>
            <div className="pane pane--a">可折叠左侧（悬停分隔条）</div>
          </SplitterPanel>
          <SplitterPanel min={120}>
            <div className="pane pane--b">右侧</div>
          </SplitterPanel>
        </Splitter>
    </>
  )
}`,
};

export const lazyCodes: DemoCodes = {
  vue3: `<script setup>
import { Splitter } from 'yp-plus'
</script>

<template>
  <YpSplitter lazy :default-size="200" style="height: 200px">
    <template #first>
      <div class="pane pane--a">lazy：拖拽时先显示指示线，松手再更新</div>
    </template>
    <template #second> <div class="pane pane--b">右侧</div> </template>
  </YpSplitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 8%,
    transparent
  );
}
.pane--b {
  background: color-mix(
    in srgb,
    var(--yp-color-success, #52c41a) 8%,
    transparent
  );
}
</style>`,
  vue2: `<script>
import { Splitter } from 'yp-ui'
</script>

<template>
  <yp-splitter lazy :default-size="200" style="height: 200px">
    <template #first>
      <div class="pane pane--a">lazy：拖拽时先显示指示线，松手再更新</div>
    </template>
    <template #second> <div class="pane pane--b">右侧</div> </template>
  </yp-splitter>
</template>

<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 8%,
    transparent
  );
}
.pane--b {
  background: color-mix(
    in srgb,
    var(--yp-color-success, #52c41a) 8%,
    transparent
  );
}
</style>`,
  react: `import { Splitter } from 'yp-react'

export function Demo() {
  return (
    <>
      <Splitter lazy defaultSize={200} style="height: 200px">
          <>
            <div className="pane pane--a">lazy：拖拽时先显示指示线，松手再更新</div>
          </>
          <> <div className="pane pane--b">右侧</div> </>
        </Splitter>
    </>
  )
}`,
};
