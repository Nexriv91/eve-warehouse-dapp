// src/main.js

import "./styles.css";

import { inventory } from "./data/inventory.js";
import { recipes } from "./data/recipes.js";
import { itemCatalog } from "./data/itemCatalog.js";

import { analyzeAllRecipes } from "./logic/crafting.js";
import { createItemCatalogMap, getItemById } from "./logic/items.js";

const itemCatalogMap = createItemCatalogMap(itemCatalog);
const recipeAnalysis = analyzeAllRecipes(recipes, inventory);

const app = document.querySelector("#app");

app.innerHTML = `
  <main class="app-shell">
    <header class="app-header">
      <div>
        <h1>EVE Frontier Warehouse</h1>
        <p>Smart Storage planning dashboard</p>
      </div>
    </header>

    <section class="section">
      <h2>Warehouse Inventory</h2>
      <div class="inventory-grid">
        ${renderInventory()}
      </div>
    </section>

    <section class="section">
      <h2>Buildable Recipes</h2>
      <div class="recipe-grid">
        ${renderRecipes()}
      </div>
    </section>
  </main>
`;

function renderInventory() {
  return inventory
    .map(item => {
      const catalogItem = getItemById(itemCatalogMap, item.itemId);

      return `
        <article class="inventory-card">
          ${renderItemIcon(catalogItem)}
          <div>
            <h3>${catalogItem.name}</h3>
            <p>${catalogItem.groupName ?? "Unknown Group"}</p>
            <strong>${item.quantity.toLocaleString()}</strong>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderRecipes() {
  return recipeAnalysis
    .map(recipe => {
      const statusClass = recipe.canBuild ? "status-buildable" : "status-missing";
      const statusText = recipe.canBuild
        ? `Can build ${recipe.maxCraftable}`
        : "Missing materials";

      return `
        <article class="recipe-card">
          <div class="recipe-card-header">
            <div>
              <h3>${recipe.name}</h3>
              <p>${recipe.category ?? "Uncategorized"}</p>
            </div>
            <span class="recipe-status ${statusClass}">
              ${statusText}
            </span>
          </div>

          <div class="recipe-inputs">
            ${recipe.inputs.map(input => renderRecipeInput(input)).join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderRecipeInput(input) {
  const catalogItem = getItemById(itemCatalogMap, input.itemId);
  const hasEnough = input.available >= input.required;

  return `
    <div class="recipe-input ${hasEnough ? "has-enough" : "needs-more"}">
      <div>
        <span>${catalogItem.name}</span>
        <small>
          Need ${input.required.toLocaleString()} / Have ${input.available.toLocaleString()}
        </small>
      </div>
      ${
        hasEnough
          ? `<strong>OK</strong>`
          : `<strong>Missing ${input.missingForOne.toLocaleString()}</strong>`
      }
    </div>
  `;
}

function renderItemIcon(item) {
  if (!item.iconUrl) {
    return `<div class="item-icon item-icon-placeholder">?</div>`;
  }

  return `
    <img 
      class="item-icon" 
      src="${item.iconUrl}" 
      alt="${item.name}" 
      loading="lazy"
    />
  `;
}