import { addItem } from "./app.js";

// Form ophalen
const form = document.querySelector("#itemForm");


//  Wordt uitgevoerd wanneer het formulier wordt verstuurd

form.addEventListener("submit", function (event) {
  event.preventDefault(); // pagina niet herladen

  // Nieuw item maken
  const item = {
    id: Date.now().toString(), // simpele unieke id
    name: form.name.value.trim(),
    quantity: Number(form.quantity.value),
    bought: false
  };

  // Item opslaan
  addItem(item);

  // Terug naar overzicht
  location.href = "index.html";
});
