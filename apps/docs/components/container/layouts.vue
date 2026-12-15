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
</style>
