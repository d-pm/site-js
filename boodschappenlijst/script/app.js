// Naam van de key in localStorage
const STORAGE_KEY = "shoppingItems";

/*
  Leest alle items uit localStorage.
  Als er nog niets is opgeslagen, geven we een lege array terug.
*/
function loadItems() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

/*
  Slaat de volledige items-array op in localStorage.
*/
const saveItems = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

/*
  Geeft alle items terug
*/
export function getItems() {
  return loadItems();
}

/*
  Voegt één nieuw item toe
*/
export function addItem(item) {
  const items = loadItems();
  items.push(item);
  saveItems(items);
}

/*
  Verwijdert een item op basis van id
*/
export function deleteItem(id) {
  const items = loadItems().filter(item => item.id !== id);
  saveItems(items);
}

/*
  Zet gekocht ↔ niet gekocht om
*/
export function toggleBought(id) {
  const items = loadItems();

  items.forEach(item => {
    if (item.id === id) {
      item.bought = !item.bought;
    }
  });

  saveItems(items);
}
