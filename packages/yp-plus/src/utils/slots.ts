import { Comment, Fragment, Text, type VNode } from 'vue'

export function flattenVNodes(nodes: VNode[] | undefined): VNode[] {
  if (!nodes) return []
  const out: VNode[] = []
  for (const node of nodes) {
    if (node.type === Comment) continue
    if (node.type === Fragment && Array.isArray(node.children)) {
      out.push(...flattenVNodes(node.children as VNode[]))
      continue
    }
    if (node.type === Text) {
      const t = String(node.children ?? '').trim()
      if (t) out.push(node)
      continue
    }
    out.push(node)
  }
  return out
}

export function vnodeComponentName(vnode: VNode): string | undefined {
  const t = vnode.type as { name?: string; __name?: string }
  return t?.name ?? t?.__name
}