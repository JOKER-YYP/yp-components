import type { VNode } from 'vue'

export function flattenVNodes(nodes: VNode[] | undefined): VNode[] {
  if (!nodes) return []
  const out: VNode[] = []
  for (const node of nodes) {
    if (!node) continue
    if (node.tag === undefined && typeof node.text === 'string') {
      if (node.text.trim()) out.push(node)
      continue
    }
    if (node.componentOptions?.children) {
      out.push(...flattenVNodes(node.componentOptions.children as VNode[]))
      continue
    }
    out.push(node)
  }
  return out
}

export function vnodeComponentName(vnode: VNode): string | undefined {
  return vnode.componentOptions?.Ctor?.options?.name as string | undefined
}