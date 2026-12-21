type Node = {
  id: string
  parent_category_id?: string | null
  parent_category?: Node | null
}

/**
 * De store-API geeft bij een categorie maar één niveau ouders terug. Deze
 * functie vult de hele keten aan uit de volledige categorielijst, zodat het
 * kruimelpad ook klopt voor een categorie op het derde niveau
 * (Home > Audio & Video > DisplayPort > DisplayPort naar HDMI).
 * Wijzigt de invoer niet; een kringverwijzing stopt de keten.
 */
export function withAncestors<T extends Node>(category: T, all: Node[]): T {
  const byId = new Map(all.map((c) => [c.id, c]))
  const build = (node: Node, seen: Set<string>): Node => {
    const parentId = node.parent_category?.id ?? node.parent_category_id ?? null
    if (!parentId || seen.has(parentId)) {
      return { ...node, parent_category: null }
    }
    const parent = byId.get(parentId) ?? node.parent_category
    if (!parent) {
      return { ...node, parent_category: null }
    }
    return {
      ...node,
      parent_category: build(parent, new Set(seen).add(parentId)),
    }
  }
  return build(category, new Set([category.id])) as T
}
