import { getItems, deleteItem, toggleBought } from "./app.js";

// HTML-elementen ophalen
const listEl = document.querySelector("#list");
const statsEl = document.querySelector("#stats");
const filterEl = document.querySelector("#filter");

/*
  Toont alles opnieuw op het scherm
*/
function render() {
  const items = getItems();
  const filter = filterEl.value;

  // Filter toepassen
  let visibleItems = items;

  if (filter === "bought") {
    visibleItems = items.filter(item => item.bought);
  }

  if (filter === "notBought") {
    visibleItems = items.filter(item => !item.bought);
  }

  // Lijst leegmaken
  listEl.innerHTML = "";

  // Items tonen
  visibleItems.forEach(item => {
    const li = document.createElement("li");

      li.innerHTML = `
      <input type="checkbox" ${item.bought ? "checked" : ""}>
      <span>${item.name} (${item.quantity})</span>
      <button>Verwijder</button>
    `;

    // Checkbox: gekocht / niet gekocht
    li.querySelector("input").addEventListener("click", () => {
      toggleBought(item.id);
      render();
    });

    // Verwijderen
    li.querySelector("button").addEventListener("click", () => {
      deleteItem(item.id);
      render();
    });

    listEl.append(li);
  });

  // Statistiek berekenen
  const boughtCount = items.filter(item => item.bought).length;

  statsEl.textContent =
    `Totaal: ${items.length} | Al gekocht: ${boughtCount}`;
}

// Filter event
filterEl.addEventListener("change", render);

// Eerste keer tonen
render();
