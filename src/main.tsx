import './App.css'

import { inventory } from './data/inventory'
import { recipes } from './data/recipes'
import { itemCatalog } from './data/itemCatalog'

import { analyzeAllRecipes } from './logic/crafting'
import { createItemCatalogMap, getItemById } from './logic/items'

function App() {
  const itemCatalogMap = createItemCatalogMap(itemCatalog)
  const recipeAnalysis = analyzeAllRecipes(recipes, inventory)

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <h1>EVE Frontier Warehouse</h1>
          <p>Smart Storage planning dashboard</p>
        </div>
      </header>

      <section className="section">
        <h2>Warehouse Inventory</h2>
        <div className="inventory-grid">
          {inventory.map((item) => {
            const catalogItem = getItemById(itemCatalogMap, item.itemId)

            return (
              <article className="inventory-card" key={item.itemId}>
                <ItemIcon item={catalogItem} />

                <div>
                  <h3>{catalogItem.name}</h3>
                  <p>{catalogItem.groupName ?? 'Unknown Group'}</p>
                  <strong>{item.quantity.toLocaleString()}</strong>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section">
        <h2>Buildable Recipes</h2>
        <div className="recipe-grid">
          {recipeAnalysis.map((recipe) => {
            const statusClass = recipe.canBuild
              ? 'status-buildable'
              : 'status-missing'

            const statusText = recipe.canBuild
              ? `Can build ${recipe.maxCraftable}`
              : 'Missing materials'

            return (
              <article className="recipe-card" key={recipe.recipeId}>
                <div className="recipe-card-header">
                  <div>
                    <h3>{recipe.name}</h3>
                    <p>{recipe.category ?? 'Uncategorized'}</p>
                  </div>

                  <span className={`recipe-status ${statusClass}`}>
                    {statusText}
                  </span>
                </div>

                <div className="recipe-inputs">
                  {recipe.inputs.map((input) => {
                    const inputItem = getItemById(itemCatalogMap, input.itemId)
                    const hasEnough = input.available >= input.required

                    return (
                      <div
                        className={`recipe-input ${
                          hasEnough ? 'has-enough' : 'needs-more'
                        }`}
                        key={`${recipe.recipeId}-${input.itemId}`}
                      >
                        <div>
                          <span>{inputItem.name}</span>
                          <small>
                            Need {input.required.toLocaleString()} / Have{' '}
                            {input.available.toLocaleString()}
                          </small>
                        </div>

                        <strong>
                          {hasEnough
                            ? 'OK'
                            : `Missing ${input.missingForOne.toLocaleString()}`}
                        </strong>
                      </div>
                    )
                  })}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}

function ItemIcon({
  item,
}: {
  item: {
    name: string
    iconUrl?: string
  }
}) {
  if (!item.iconUrl) {
    return <div className="item-icon item-icon-placeholder">?</div>
  }

  return (
    <img
      className="item-icon"
      src={item.iconUrl}
      alt={item.name}
      loading="lazy"
    />
  )
}

export default App