<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import AutoplayConfig from "./autoplay-config.vue";
import Effect from "./effect.vue";
import Vertical from "./vertical.vue";
import Card from "./card.vue";
import Coverflow from "./coverflow.vue";
import Pagination from "./pagination.vue";
import Loop from "./loop.vue";
import Arrows from "./arrows.vue";
import Trigger from "./trigger.vue";
import Multi from "./multi.vue";
import Methods from "./methods.vue";
import Interaction from "./interaction.vue";
import {
  basicCodes,
  extraCodes,
  autoplayConfigCodes,
  effectCodes,
  verticalCodes,
  cardCodes,
  coverflowCodes,
  paginationCodes,
  loopCodes,
  arrowsCodes,
  triggerCodes,
  multiCodes,
  methodsCodes,
  interactionCodes,
} from "./codes";
import {
  carouselPropRows,
  carouselEventRows,
  carouselSlotRows,
  carouselExposeRows,
  carouselItemPropRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Carousel 走马灯</h1>
    <p class="demo-intro">在有限空间内轮播展示内容。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        默认横向滑动；可用 <code>height</code>、<code>arrow</code>
        控制高度与箭头。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="自动播放">自动播放</h2>
      <p class="demo-desc">
        <code>autoplay</code> + <code>interval</code> /
        <code>autoplaySpeed</code>；默认悬停暂停。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="自动播放配置">自动播放高级配置</h2>
      <p class="demo-desc">
        Swiper 风格对象：<code>delay</code>、<code>reverseDirection</code>、
        <code>stopOnLastSlide</code>、<code>pauseOnMouseEnter</code>
      </p>
      <DemoBlock :codes="autoplayConfigCodes"><AutoplayConfig /></DemoBlock>
      <h2 id="指示器">指示器 / 分页器</h2>
      <p class="demo-desc">
        <code>pagination.type</code>：bullets / dots-bar / fraction /
        progressbar； <code>indicator-position</code> 可置于外侧。
      </p>
      <DemoBlock :codes="paginationCodes"><Pagination /></DemoBlock>
      <h2 id="循环">是否循环</h2>
      <p class="demo-desc">
        默认 <code>loop</code> 开启且为<strong>无缝衔接</strong>。
        若需末页回弹到首页，设 <code>loop-mode="rewind"</code> /
        <code>rewind</code><code>:loop="false"</code> 则到边界停止。
      </p>
      <DemoBlock :codes="loopCodes"><Loop /></DemoBlock>
      <h2 id="箭头">切换箭头</h2>
      <p class="demo-desc">
        <code>arrow</code> / <code>navigation.showSlideBtn</code>：
        <code>always</code> | <code>hover</code> | <code>never</code>
      </p>
      <DemoBlock :codes="arrowsCodes"><Arrows /></DemoBlock>
      <h2 id="指示器触发">指示器触发方式</h2>
      <p class="demo-desc">
        <code>trigger</code>：<code>hover</code>（默认）或 <code>click</code>
      </p>
      <DemoBlock :codes="triggerCodes"><Trigger /></DemoBlock>
      <h2 id="渐隐切换">渐隐切换</h2>
      <p class="demo-desc">
        <code>effect="fade"</code>（<code>animation="fade"</code> /
        <code>effect</code>）。
      </p>
      <DemoBlock :codes="effectCodes"><Effect /></DemoBlock>
      <h2 id="纵向">纵向</h2>
      <p class="demo-desc">
        <code>direction="vertical"</code>；可用
        <code>dot-placement</code> 把指示器放在侧边。
      </p>
      <DemoBlock :codes="verticalCodes"><Vertical /></DemoBlock>
      <h2 id="多图">多图与间距</h2>
      <p class="demo-desc">
        Swiper <code>slidesPerView</code> / <code>spaceBetween</code> /
        <code>slidesPerGroup</code> / <code>centeredSlides</code>
      </p>
      <DemoBlock :codes="multiCodes"><Multi /></DemoBlock>
      <h2 id="卡片模式">卡片模式</h2>
      <p class="demo-desc">
        设置 <code>type="card"</code> 以卡片样式展示；可用
        <code>cardScale</code> 调整两侧缩放，点击两侧卡片可切换。演示用蓝 / 绿 /
        橙三种底色区分。
      </p>
      <DemoBlock :codes="cardCodes"><Card /></DemoBlock>
      <h2 id="coverflow">Coverflow 3D</h2>
      <p class="demo-desc">
        <code>effect="coverflow"</code>（或 <code>:coverflow="true"</code> /
        配置对象），。 可用 <code>rotate</code> / <code>depth</code> /
        <code>stretch</code> / <code>scale</code> 调节。
      </p>
      <DemoBlock :codes="coverflowCodes"><Coverflow /></DemoBlock>
      <h2 id="交互">拖拽 / 键盘 / 滚轮</h2>
      <p class="demo-desc">
        <code>grabCursor</code>、<code>draggable</code>、<code>keyboard</code>、
        <code>mousewheel</code>、<code>speed</code>、<code>dotPlacement</code>
      </p>
      <DemoBlock :codes="interactionCodes"><Interaction /></DemoBlock>
      <h2 id="受控与方法">受控与方法</h2>
      <p class="demo-desc">
        <code>v-model</code> / <code>current</code>；expose
        <code>prev</code>、<code>next</code>、<code>slideTo</code>、
        <code>setActiveItem</code>；配合 <code>YpCarouselItem</code> 的
        <code>name</code>
      </p>
      <DemoBlock :codes="methodsCodes"><Methods /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="carousel-api">Carousel API</h2>
      <ApiTable title="Carousel Props" :rows="carouselPropRows" />
      <ApiTable title="Carousel Events" :rows="carouselEventRows" />
      <ApiTable title="Carousel Slots" :rows="carouselSlotRows" />
      <ApiTable title="Carousel Exposes" :rows="carouselExposeRows" />
      <ApiTable title="CarouselItem Props" :rows="carouselItemPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>Banner、焦点图、产品截图切换</li>
        <li>空间不足时收纳一组平级内容轮播展示</li>
      </ul>
    </div>
  </div>
</template>
<style scoped>
.component-doc :deep(h1) {
  margin-top: 0;
}
.component-doc :deep(h2) {
  margin-top: 2rem;
  border-top: 0;
}
.demo-desc {
  margin: 0 0 12px;
  font-size: 14px;
  color: var(--yp-color-text-secondary, #5c6778);
  line-height: 1.6;
}
.demo-desc code {
  font-size: 13px;
}
</style>
