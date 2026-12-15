<script lang="ts">
import Vue from 'vue'
import { spaceCompactClassName, type SpaceCompactBaseProps } from 'yp-shared'
import { flattenVNodes } from '../utils/slots'

export default Vue.extend({
  name: 'YpSpaceCompact',
  props: {
    direction: String,
    orientation: String,
    vertical: Boolean,
    block: Boolean,
    size: String,
  },
  computed: {
    classes(): string {
      return spaceCompactClassName(this.$props as SpaceCompactBaseProps)
    },
  },
  render(h) {
    const children = flattenVNodes(this.$slots.default)
    return h(
      'div',
      { class: this.classes },
      children.map((vnode, index) =>
        h('div', { class: 'yp-space-compact__item', key: index }, [vnode]),
      ),
    )
  },
})
</script>
