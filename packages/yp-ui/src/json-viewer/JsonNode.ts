import { computed, defineComponent, h, ref, type PropType } from 'vue'
import { formatJsonPrimitive, jsonValueType } from 'yp-shared'

export const JsonNode = defineComponent({
  name: 'YpJsonNode',
  props: {
    value: { type: null as unknown as PropType<unknown>, required: true },
    path: { type: String, required: true },
    depth: { type: Number, required: true },
    expandDepth: { type: Number, required: true },
    label: { type: String, default: '' },
    isRoot: { type: Boolean, default: false },
  },
  setup(nodeProps) {
    const type = computed(() => jsonValueType(nodeProps.value))
    const isComplex = computed(
      () => type.value === 'object' || type.value === 'array',
    )
    const open = ref(
      nodeProps.depth < nodeProps.expandDepth ||
        (nodeProps.isRoot && nodeProps.expandDepth > 0),
    )

    const entries = computed(() => {
      if (type.value === 'array') {
        return (nodeProps.value as unknown[]).map((v, i) => ({
          key: String(i),
          value: v,
        }))
      }
      if (
        type.value === 'object' &&
        nodeProps.value &&
        typeof nodeProps.value === 'object'
      ) {
        return Object.keys(nodeProps.value as object).map((k) => ({
          key: k,
          value: (nodeProps.value as Record<string, unknown>)[k],
        }))
      }
      return [] as Array<{ key: string; value: unknown }>
    })

    function toggle() {
      if (!isComplex.value) return
      open.value = !open.value
    }

    return () => {
      const caret = (symbol?: string) =>
        h(
          'span',
          {
            class: [
              'yp-json-viewer__caret',
              !symbol && 'yp-json-viewer__caret--empty',
            ],
            'aria-hidden': 'true',
          },
          symbol || '',
        )

      if (!isComplex.value) {
        return h('div', { class: 'yp-json-viewer__row' }, [
          caret(),
          !nodeProps.isRoot
            ? h('span', { class: 'yp-json-viewer__key' }, `${nodeProps.label}: `)
            : null,
          h(
            'span',
            { class: `yp-json-viewer__val yp-json-viewer__val--${type.value}` },
            formatJsonPrimitive(nodeProps.value),
          ),
        ])
      }

      const bracketOpen = type.value === 'array' ? '[' : '{'
      const bracketClose = type.value === 'array' ? ']' : '}'
      const summary = `${bracketOpen}${entries.value.length}${bracketClose}`

      return h('div', { class: 'yp-json-viewer__node' }, [
        h(
          'div',
          {
            class: 'yp-json-viewer__row yp-json-viewer__row--toggle',
            onClick: toggle,
          },
          [
            caret(open.value ? '▾' : '▸'),
            !nodeProps.isRoot
              ? h(
                  'span',
                  { class: 'yp-json-viewer__key' },
                  `${nodeProps.label}: `,
                )
              : null,
            h(
              'span',
              { class: 'yp-json-viewer__preview' },
              open.value ? bracketOpen : summary,
            ),
          ],
        ),
        // 子节点单独缩进；闭合括号与开头 {/[ 同级对齐
        open.value
          ? h('div', { class: 'yp-json-viewer__children' }, [
              ...entries.value.map((item) =>
                h(JsonNode, {
                  key: `${nodeProps.path}.${item.key}`,
                  value: item.value,
                  path: `${nodeProps.path}.${item.key}`,
                  depth: nodeProps.depth + 1,
                  expandDepth: nodeProps.expandDepth,
                  label: item.key,
                }),
              ),
            ])
          : null,
        open.value
          ? h('div', { class: 'yp-json-viewer__row yp-json-viewer__row--close' }, [
              caret(),
              h('span', { class: 'yp-json-viewer__preview' }, bracketClose),
            ])
          : null,
      ])
    }
  },
})
