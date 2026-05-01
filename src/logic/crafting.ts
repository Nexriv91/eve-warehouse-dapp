export type InventoryItem = {
  itemId: number
  quantity: number
}

export type RecipeInput = {
  itemId: number
  quantity: number
}

export type RecipeOutput = {
  itemId: number
  quantity: number
}

export type Recipe = {
  id: string
  name: string
  category?: string
  source?: string
  lastVerified?: string
  outputs: RecipeOutput[]
  inputs: RecipeInput[]
}

export function createInventoryMap(inventory: InventoryItem[]) {
  return new Map(inventory.map((item) => [item.itemId, item.quantity]))
}

export function analyzeRecipe(recipe: Recipe, inventory: InventoryItem[]) {
  const inventoryMap = createInventoryMap(inventory)

  let maxCraftable = Infinity

  const inputAnalysis = recipe.inputs.map((input) => {
    const available = inventoryMap.get(input.itemId) ?? 0
    const required = input.quantity
    const craftableFromInput = Math.floor(available / required)
    const missingForOne = Math.max(required - available, 0)

    maxCraftable = Math.min(maxCraftable, craftableFromInput)

    return {
      itemId: input.itemId,
      required,
      available,
      missingForOne,
    }
  })

  if (!recipe.inputs.length) {
    maxCraftable = 0
  }

  return {
    recipeId: recipe.id,
    name: recipe.name,
    category: recipe.category,
    outputs: recipe.outputs,
    maxCraftable,
    canBuild: maxCraftable > 0,
    inputs: inputAnalysis,
  }
}

export function analyzeAllRecipes(
  recipes: Recipe[],
  inventory: InventoryItem[],
) {
  return recipes.map((recipe) => analyzeRecipe(recipe, inventory))
}