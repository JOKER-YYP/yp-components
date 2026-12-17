<template>
  <YpCapture
    show-action
    action-text="导出长图"
    :scale="2"
    background-color="#0f172a"
    filename="dark-card.png"
  >
    <div class="card">
      <h3>内置导出按钮</h3>
      <p>设置 <code>show-action</code> 后，容器顶部会出现导出按钮（导出时自动忽略）。</p>
      <div class="card__stats">
        <div><strong>128</strong><span>任务</span></div>
        <div><strong>96%</strong><span>完成率</span></div>
        <div><strong>4.8</strong><span>评分</span></div>
      </div>
    </div>
  </YpCapture>
</template>

<style scoped>
.card {
  padding: 24px 20px;
  border-radius: 14px;
  color: #e2e8f0;
  background:
    radial-gradient(600px 240px at 10% 0%, rgba(56, 189, 248, 0.22), transparent 55%),
    linear-gradient(160deg, #0f172a 0%, #1e293b 100%);
}
.card h3 {
  margin: 0 0 8px;
  font-size: 18px;
  color: #fff;
}
.card p {
  margin: 0 0 18px;
  font-size: 13px;
  line-height: 1.6;
  color: rgba(226, 232, 240, 0.78);
}
.card code {
  color: #7dd3fc;
}
.card__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.card__stats > div {
  padding: 12px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.card__stats strong {
  font-size: 20px;
  color: #fff;
}
.card__stats span {
  font-size: 12px;
  color: rgba(226, 232, 240, 0.65);
}
</style>
