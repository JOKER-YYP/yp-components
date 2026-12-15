import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Container, ContainerHeader, ContainerMain } from 'yp-plus'
</script>

<template>
  <div class="demo-container">
    <YpContainer>
      <YpContainerHeader>Header</YpContainerHeader>
      <YpContainerMain>Main</YpContainerMain>
    </YpContainer>
  </div>
</template>

<style scoped>
.demo-container :deep(.yp-container) {
  height: 200px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  overflow: hidden;
}
.demo-container :deep(.yp-container__header) {
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 12%, #fff);
  justify-content: center;
}
.demo-container :deep(.yp-container__main) {
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 6%, #fff);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>`,
  vue2: `<script>
import { Container, ContainerHeader, ContainerMain } from 'yp-ui'
</script>

<template>
  <div class="demo-container">
    <yp-container>
      <yp-container-header>Header</yp-container-header>
      <yp-container-main>Main</yp-container-main>
    </yp-container>
  </div>
</template>

<style scoped>
.demo-container :deep(.yp-container) {
  height: 200px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  overflow: hidden;
}
.demo-container :deep(.yp-container__header) {
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 12%, #fff);
  justify-content: center;
}
.demo-container :deep(.yp-container__main) {
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 6%, #fff);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>`,
  react: `import { Container, ContainerHeader, ContainerMain } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-container">
          <Container>
            <ContainerHeader>Header</ContainerHeader>
            <ContainerMain>Main</ContainerMain>
          </Container>
        </div>
    </>
  )
}`,
};

export const layoutsCodes: DemoCodes = {
  vue3: `<script setup>
import { Container, ContainerAside, ContainerFooter, ContainerHeader, ContainerMain } from 'yp-plus'
</script>

<template>
  <div class="layouts">
    <YpContainer class="box">
      <YpContainerHeader>Header</YpContainerHeader>
      <YpContainerMain>Main</YpContainerMain>
      <YpContainerFooter>Footer</YpContainerFooter>
    </YpContainer>
    <YpContainer class="box">
      <YpContainerAside width="120px">Aside</YpContainerAside>
      <YpContainerMain>Main</YpContainerMain>
    </YpContainer>
    <YpContainer class="box">
      <YpContainerHeader>Header</YpContainerHeader>
      <YpContainer>
        <YpContainerAside width="120px">Aside</YpContainerAside>
        <YpContainerMain>Main</YpContainerMain>
      </YpContainer>
    </YpContainer>
    <YpContainer class="box">
      <YpContainerAside width="120px">Aside</YpContainerAside>
      <YpContainer>
        <YpContainerHeader>Header</YpContainerHeader>
        <YpContainerMain>Main</YpContainerMain>
        <YpContainerFooter>Footer</YpContainerFooter>
      </YpContainer>
    </YpContainer>
  </div>
</template>

<style scoped>
.layouts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}
.box {
  height: 220px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  overflow: hidden;
}
.layouts :deep(.yp-container__header),
.layouts :deep(.yp-container__footer) {
  justify-content: center;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 14%, #fff);
}
.layouts :deep(.yp-container__aside) {
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 22%, #fff);
}
.layouts :deep(.yp-container__aside-body) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0;
}
.layouts :deep(.yp-container__main) {
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 6%, #fff);
}
</style>`,
  vue2: `<script>
import { Container, ContainerAside, ContainerFooter, ContainerHeader, ContainerMain } from 'yp-ui'
</script>

<template>
  <div class="layouts">
    <yp-container class="box">
      <yp-container-header>Header</yp-container-header>
      <yp-container-main>Main</yp-container-main>
      <yp-container-footer>Footer</yp-container-footer>
    </yp-container>
    <yp-container class="box">
      <yp-container-aside width="120px">Aside</yp-container-aside>
      <yp-container-main>Main</yp-container-main>
    </yp-container>
    <yp-container class="box">
      <yp-container-header>Header</yp-container-header>
      <yp-container>
        <yp-container-aside width="120px">Aside</yp-container-aside>
        <yp-container-main>Main</yp-container-main>
      </yp-container>
    </yp-container>
    <yp-container class="box">
      <yp-container-aside width="120px">Aside</yp-container-aside>
      <yp-container>
        <yp-container-header>Header</yp-container-header>
        <yp-container-main>Main</yp-container-main>
        <yp-container-footer>Footer</yp-container-footer>
      </yp-container>
    </yp-container>
  </div>
</template>

<style scoped>
.layouts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}
.box {
  height: 220px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  overflow: hidden;
}
.layouts :deep(.yp-container__header),
.layouts :deep(.yp-container__footer) {
  justify-content: center;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 14%, #fff);
}
.layouts :deep(.yp-container__aside) {
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 22%, #fff);
}
.layouts :deep(.yp-container__aside-body) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0;
}
.layouts :deep(.yp-container__main) {
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 6%, #fff);
}
</style>`,
  react: `import { Container, ContainerAside, ContainerFooter, ContainerHeader, ContainerMain } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="layouts">
          <Container className="box">
            <ContainerHeader>Header</ContainerHeader>
            <ContainerMain>Main</ContainerMain>
            <ContainerFooter>Footer</ContainerFooter>
          </Container>
          <Container className="box">
            <ContainerAside width="120px">Aside</ContainerAside>
            <ContainerMain>Main</ContainerMain>
          </Container>
          <Container className="box">
            <ContainerHeader>Header</ContainerHeader>
            <Container>
              <ContainerAside width="120px">Aside</ContainerAside>
              <ContainerMain>Main</ContainerMain>
            </Container>
          </Container>
          <Container className="box">
            <ContainerAside width="120px">Aside</ContainerAside>
            <Container>
              <ContainerHeader>Header</ContainerHeader>
              <ContainerMain>Main</ContainerMain>
              <ContainerFooter>Footer</ContainerFooter>
            </Container>
          </Container>
        </div>
    </>
  )
}`,
};

export const asideCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Container, ContainerAside, ContainerHeader, ContainerMain } from 'yp-plus'

const collapsed = ref(false);
</script>

<template>
  <YpContainer class="box" style="height: 260px">
    <YpContainerAside
      v-model:collapsed="collapsed"
      width="200px"
      :collapsed-width="64"
      collapsible
      theme="dark"
    >
      <div class="nav">侧栏 {{ collapsed ? "折叠" : "展开" }}</div>
    </YpContainerAside>
    <YpContainer>
      <YpContainerHeader bordered>Header</YpContainerHeader>
      <YpContainerMain>主内容区，可点击侧栏底部触发器折叠</YpContainerMain>
    </YpContainer>
  </YpContainer>
</template>

<style scoped>
.box {
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  overflow: hidden;
}
.nav {
  padding: 8px 4px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Container, ContainerAside, ContainerHeader, ContainerMain } from 'yp-ui'

const collapsed = ref(false);
</script>

<template>
  <yp-container class="box" style="height: 260px">
    <yp-container-aside
      v-model:collapsed="collapsed"
      width="200px"
      :collapsed-width="64"
      collapsible
      theme="dark"
    >
      <div class="nav">侧栏 {{ collapsed ? "折叠" : "展开" }}</div>
    </yp-container-aside>
    <yp-container>
      <yp-container-header bordered>Header</yp-container-header>
      <yp-container-main>主内容区，可点击侧栏底部触发器折叠</yp-container-main>
    </yp-container>
  </yp-container>
</template>

<style scoped>
.box {
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  overflow: hidden;
}
.nav {
  padding: 8px 4px;
}
</style>`,
  react: `import { useState } from 'react'
import { Container, ContainerAside, ContainerHeader, ContainerMain } from 'yp-react'

export function Demo() {
  const [collapsed, setCollapsed] = useState(false)
  ;
  return (
    <>
      <Container className="box" style="height: 260px">
          <ContainerAside
            collapsed={collapsed} onCollapsedChange={setCollapsed}
            width="200px"
            collapsedWidth={64}
            collapsible
            theme="dark"
          >
            <div className="nav">侧栏 {{ collapsed ? "折叠" : "展开" }}</div>
          </ContainerAside>
          <Container>
            <ContainerHeader bordered>Header</ContainerHeader>
            <ContainerMain>主内容区，可点击侧栏底部触发器折叠</ContainerMain>
          </Container>
        </Container>
    </>
  )
}`,
};
