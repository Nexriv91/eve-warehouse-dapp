export type CatalogItem = {
  itemId: number
  smartItemId?: string
  name: string
  categoryName?: string
  groupName?: string
  iconUrl?: string
}

export function createItemCatalogMap(itemCatalog: CatalogItem[]) {
  return new Map(itemCatalog.map((item) => [item.itemId, item]))
}

export function getItemById(
  itemCatalogMap: Map<number, CatalogItem>,
  itemId: number,
): CatalogItem {
  return (
    itemCatalogMap.get(itemId) ?? {
      itemId,
      name: `Unknown Item (${itemId})`,
      categoryName: 'Unknown',
      groupName: 'Unknown',
      iconUrl: '',
    }
  )
}