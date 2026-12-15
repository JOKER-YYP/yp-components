<template>
  <div style="display: flex; gap: 24px; align-items: center">
    <YpProgress :percent="75" status="success" /><YpProgress
      type="circle"
      :percent="80"
    />
  </div>
</template>
