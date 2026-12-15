<script lang="ts">
import Vue, { type VNode } from 'vue'
import {
  resolveSpaceProps,
  spaceClassName,
  spaceInlineStyle,
  type SpaceBaseProps,
} from 'yp-shared'
import { flattenVNodes } from '../utils/slots'

export default Vue.extend({
  name: 'YpSpace',
  props: {
    direction: String,
    orientation: String,
    vertical: Boolean,
    size: [String, Number, Array],
    align: String,
    alignment: String,
    justify: String,
    wrap: Boolean,
    breakLine: Boolean,
    fill: Boolean,
    fillRatio: { type: Number, default: 100 },
    inline: { type: Boolean, default: true },
    reverse: Boolean,
    wrapItem: { type: Boolean, default: true },
    separator: String,
    spacer: String,
    split: String,
  },
  computed: {
    resolved(): ReturnType<typeof resolveSpaceProps> {
      return resolveSpaceProps(this.$props as SpaceBaseProps)
    },
    classes(): string {
      return spaceClassName(this.$props as SpaceBaseProps)
    },
    inlineStyle(): Record<string, string> {
      return spaceInlineStyle(this.$props as SpaceBaseProps)
    },
  },
  methods: {
    renderChildren(h: typeof Vue.prototype.$createElement): VNode[] {
      const children = flattenVNodes(this.$slots.default)
      const nodes: VNode[] = []
      const sepSlot = this.$slots.separator
      const sepText = this.resolved.separator
      children.forEach((vnode, index) => {
        if (this.resolved.wrapItem) {
          nodes.push(h('div', { class: 'yp-space__item', key: `item-${index}` }, [vnode]))
        } else {
          nodes.push(vnode)
        }
        if (index < children.length - 1 && (sepText || sepSlot)) {
          nodes.push(
            h(
              'div',
              { class: 'yp-space__separator', key: `sep-${index}`, attrs: { 'aria-hidden': 'true' } },
              sepSlot || [sepText],
            ),
          )
        }
      })
      return nodes
    },
  },
  render(h) {
    return h('div', { class: this.classes, style: this.inlineStyle }, this.renderChildren(h))
  },
})
</script>
