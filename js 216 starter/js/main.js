// =====================================================================
// main.js – The Byte Café
// Team: Partner A ______Nancy muthoni______________  Partner B _____Douglas odira_______________
//
// Loaded with <script type="module">, so it runs after the HTML is parsed.
// Work through the PARTS in order. Write a short comment above each
// piece of code you add, saying WHY it is there.
// =====================================================================
import {
  formatPrice, greeting, isOpen, filterByCategory, searchItems,
  orderTotal, countItems, addToOrder, removeFromOrder,
} from './logic.js';
import { menu as menuData } from './menu-data.js';   // PART 8: delete this line

console.log('main.js is running');                    // PART 0: check the console

// ---------------------------------------------------------------------
// PART 3 – DOM basics: select elements and change their content
// ---------------------------------------------------------------------
const now = new Date();

// 3a. Put the current year into <span id="year"> in the footer
document.querySelector('#year').textContent = now.getFullYear();

// 3b. Put greeting(hour) + "!" into <p id="greeting"> (hour = now.getHours())
document.querySelector('#greeting').textContent = `${greeting(now.getHours())}!`;

// 3c. Use isOpen(day, hour) to fill <p id="open-status">:
//     "Open now" + class is-open, or "Closed – see you soon" + class is-closed
const openStatus = document.querySelector('#open-status');
if (isOpen(now.getDay(), now.getHours())) {
  openStatus.textContent = 'Open now';
  openStatus.classList.add('is-open');
} else {
  openStatus.textContent = 'Closed – see you soon';
  openStatus.classList.add('is-closed');
}

// ---------------------------------------------------------------------
// Application state: the data the page is drawn from
// ---------------------------------------------------------------------
let menu = menuData;           // PART 8: change to  let menu = [];
let category = 'all';          // the active filter button
let searchText = '';           // what is typed in the search box
let order = [];                // PART 6: change to  let order = loadOrder();

// ---------------------------------------------------------------------
// PART 4 – Render the menu: create one table row per item
// ---------------------------------------------------------------------
const menuBody = document.querySelector('#menu-body');
const menuStatus = document.querySelector('#menu-status');

// 4a. Return a <tr> with five <td>s: name, description, size, price, Add button
function createRow(item) {
  const tr = document.createElement('tr');

  const name = document.createElement('td');
  name.textContent = item.name;

  // TODO 4a: description, size, price (with class "num") and the Add button cell
  const description = document.createElement('td');
  description.textContent = item.description;

  const size = document.createElement('td');
  size.textContent = item.size;

  const price = document.createElement('td');
  price.textContent = item.price;
  price.classList.add('num');

  const action = document.createElement('td');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'add-btn';
  button.textContent = 'Add';
  button.dataset.id = item.id;   // <button data-id="3">
  button.setAttribute('aria-label', `Add ${item.name} to your order`);
  action.append(button);

  tr.append(name, description, size, price, action);             // TODO 4a: append all five cells
  return tr;
}

// 4b. Empty the table body, then add one row per visible item
function renderMenu() {
  const visible = menu;        // PART 5: filter by category and search text

  // TODO 4b
  menuBody.replaceChildren(); // remove the old rows

  for (const item of visible) {
    menuBody.append(createRow(item));
  }

  // TODO 5c: update menuStatus ("Showing 4 of 12 items" / "No items match your search.")
}

// ---------------------------------------------------------------------
// PART 5 – Events: filter buttons and the search box
// ---------------------------------------------------------------------
// 5a. Filter buttons (one listener on .filters)

<<<<<<< HEAD
const filters = document.querySelector('.filters');

filters.addEventListener('click',(event)=>{
  const button = event.target.closest('.filter');
  if(!button) return;

  category= button.dataset.ca;
  for (const b of filters.querySelectorAll('.filter')){
    b.classList.toggle('is-active',b===button);
  }
  renderMenu();
})
=======
>>>>>>> 3b8af58 (Modify main.js)

// 5b. Search box ("input" event)
document.querySelector('#search').addEventListener('input', (event) => {
  searchText = event.target.value;
  renderMenu();
});
 
// 5c – change renderMenu(): the first line and the status at the end
function renderMenu() {
  const visible = searchItems(filterByCategory(menu, category), searchText);
 
  menuBody.replaceChildren();
  for (const item of visible) {
    menuBody.append(createRow(item));
  }
 
  if (visible.length === 0) {
    menuStatus.textContent = 'No items match your search.';
  } else {
    menuStatus.textContent = `Showing ${visible.length} of ${menu.length} items`;
  }
}




// ---------------------------------------------------------------------
// PART 6 – The order: event delegation + localStorage
// ---------------------------------------------------------------------
const orderList = document.querySelector('#order-list');
const orderEmpty = document.querySelector('#order-empty');

// 6a. ONE click listener on menuBody for every Add button


// 6b. Draw the order (given – read it