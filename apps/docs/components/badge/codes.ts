import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Badge, Button } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpBadge :count="5"> <YpButton>消息</YpButton> </YpBadge>
      <YpBadge :value="12" type="primary">
        <YpButton>value/type</YpButton>
      </YpBadge>
      <YpBadge :count="120"> <YpButton>溢出 99+</YpButton> </YpBadge>
      <YpBadge :count="120" :max-count="10">
        <YpButton>maxCount=10</YpButton>
      </YpBadge>
      <YpBadge :count="0" show-zero> <YpButton>显示零</YpButton> </YpBadge>
    </div>
    <div class="demo-row">
      <YpBadge :count="8" type="success"><YpButton>success</YpButton></YpBadge>
      <YpBadge :count="8" type="warning"><YpButton>warning</YpButton></YpBadge>
      <YpBadge :count="8" type="info"><YpButton>info</YpButton></YpBadge>
      <YpBadge :count="8" color="#626aef"
        ><YpButton>自定义色</YpButton></YpBadge
      >
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Badge, Button } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-badge :count="5"> <yp-button>消息</yp-button> </yp-badge>
      <yp-badge :value="12" type="primary">
        <yp-button>value/type</yp-button>
      </yp-badge>
      <yp-badge :count="120"> <yp-button>溢出 99+</yp-button> </yp-badge>
      <yp-badge :count="120" :max-count="10">
        <yp-button>maxCount=10</yp-button>
      </yp-badge>
      <yp-badge :count="0" show-zero> <yp-button>显示零</yp-button> </yp-badge>
    </div>
    <div class="demo-row">
      <yp-badge :count="8" type="success"><yp-button>success</yp-button></yp-badge>
      <yp-badge :count="8" type="warning"><yp-button>warning</yp-button></yp-badge>
      <yp-badge :count="8" type="info"><yp-button>info</yp-button></yp-badge>
      <yp-badge :count="8" color="#626aef"
        ><yp-button>自定义色</yp-button></yp-badge
      >
    </div>
  </div>
</template>`,
  react: `import { Badge, Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Badge count={5}> <Button>消息</Button> </Badge>
            <Badge value={12} type="primary">
              <Button>value/type</Button>
            </Badge>
            <Badge count={120}> <Button>溢出 99+</Button> </Badge>
            <Badge count={120} maxCount={10}>
              <Button>maxCount=10</Button>
            </Badge>
            <Badge count={0} show-zero> <Button>显示零</Button> </Badge>
          </div>
          <div className="demo-row">
            <Badge count={8} type="success"><Button>success</Button></Badge>
            <Badge count={8} type="warning"><Button>warning</Button></Badge>
            <Badge count={8} type="info"><Button>info</Button></Badge>
            <Badge count={8} color="#626aef"
              ><Button>自定义色</Button></Badge
            >
          </div>
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Badge, Button } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpBadge dot> <YpButton>dot</YpButton> </YpBadge>
      <YpBadge is-dot type="primary"> <YpButton>is-dot</YpButton> </YpBadge>
      <YpBadge :count="5" processing> <YpButton>processing</YpButton> </YpBadge>
      <YpBadge :count="5" size="small"> <YpButton>small</YpButton> </YpBadge>
      <YpBadge :count="5" shape="round"> <YpButton>round</YpButton> </YpBadge>
      <YpBadge :count="5" :offset="[10, 5]">
        <YpButton>offset</YpButton>
      </YpBadge>
      <YpBadge :count="5" :show="false"> <YpButton>隐藏</YpButton> </YpBadge>
    </div>
    <div class="demo-row">
      <YpBadge status="success" text="成功" />
      <YpBadge status="processing" text="进行中" />
      <YpBadge status="default" text="默认" />
      <YpBadge status="error" text="失败" />
      <YpBadge status="warning" text="警告" />
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Badge, Button } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-badge dot> <yp-button>dot</yp-button> </yp-badge>
      <yp-badge is-dot type="primary"> <yp-button>is-dot</yp-button> </yp-badge>
      <yp-badge :count="5" processing> <yp-button>processing</yp-button> </yp-badge>
      <yp-badge :count="5" size="small"> <yp-button>small</yp-button> </yp-badge>
      <yp-badge :count="5" shape="round"> <yp-button>round</yp-button> </yp-badge>
      <yp-badge :count="5" :offset="[10, 5]">
        <yp-button>offset</yp-button>
      </yp-badge>
      <yp-badge :count="5" :show="false"> <yp-button>隐藏</yp-button> </yp-badge>
    </div>
    <div class="demo-row">
      <yp-badge status="success" text="成功" />
      <yp-badge status="processing" text="进行中" />
      <yp-badge status="default" text="默认" />
      <yp-badge status="error" text="失败" />
      <yp-badge status="warning" text="警告" />
    </div>
  </div>
</template>`,
  react: `import { Badge, Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Badge dot> <Button>dot</Button> </Badge>
            <Badge is-dot type="primary"> <Button>is-dot</Button> </Badge>
            <Badge count={5} processing> <Button>processing</Button> </Badge>
            <Badge count={5} size="small"> <Button>small</Button> </Badge>
            <Badge count={5} shape="round"> <Button>round</Button> </Badge>
            <Badge count={5} offset={[10, 5]}>
              <Button>offset</Button>
            </Badge>
            <Badge count={5} show={false}> <Button>隐藏</Button> </Badge>
          </div>
          <div className="demo-row">
            <Badge status="success" text="成功" />
            <Badge status="processing" text="进行中" />
            <Badge status="default" text="默认" />
            <Badge status="error" text="失败" />
            <Badge status="warning" text="警告" />
          </div>
        </div>
    </>
  )
}`,
};

export const ribbonCodes: DemoCodes = {
  vue3: `<script setup>
import { BadgeRibbon } from 'yp-plus'
</script>

<template>
  <div class="demo-col ribbon-demo">
    <YpBadgeRibbon text="新品">
      <div class="ribbon-card">Ribbon end（默认）</div>
    </YpBadgeRibbon>
    <YpBadgeRibbon text="热卖" color="#00a870" placement="start">
      <div class="ribbon-card">Ribbon start + 自定义色</div>
    </YpBadgeRibbon>
  </div>
</template>

<style scoped>
.ribbon-demo {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}
.ribbon-card {
  padding: 24px 16px;
  background: var(--yp-demo-code-bg, #f4f6f8);
  border: 1px solid var(--yp-demo-border, #e2e8f0);
  border-radius: 6px;
  min-height: 72px;
}
</style>`,
  vue2: `<script>
import { BadgeRibbon } from 'yp-ui'
</script>

<template>
  <div class="demo-col ribbon-demo">
    <yp-badge-ribbon text="新品">
      <div class="ribbon-card">Ribbon end（默认）</div>
    </yp-badge-ribbon>
    <yp-badge-ribbon text="热卖" color="#00a870" placement="start">
      <div class="ribbon-card">Ribbon start + 自定义色</div>
    </yp-badge-ribbon>
  </div>
</template>

<style scoped>
.ribbon-demo {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}
.ribbon-card {
  padding: 24px 16px;
  background: var(--yp-demo-code-bg, #f4f6f8);
  border: 1px solid var(--yp-demo-border, #e2e8f0);
  border-radius: 6px;
  min-height: 72px;
}
</style>`,
  react: `import { BadgeRibbon } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col ribbon-demo">
          <BadgeRibbon text="新品">
            <div className="ribbon-card">Ribbon end（默认）</div>
          </BadgeRibbon>
          <BadgeRibbon text="热卖" color="#00a870" placement="start">
            <div className="ribbon-card">Ribbon start + 自定义色</div>
          </BadgeRibbon>
        </div>
    </>
  )
}`,
};
