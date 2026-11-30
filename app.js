/**
 * Project Archive - Internal Wholesale Inventory & Sample Tracker
 * Structured with clean separation of state, DOM rendering, and CSV export.
 */

// Initial wholesale phone & device dataset (simulating SharePoint/Excel records)
let inventoryData = [
  { sku: "PHN-APL-17", name: "iPhone 17 Pro - 256GB Titanium", category: "Smartphones", stock: 145, status: "In Stock" },
  { sku: "PHN-SAM-26", name: "Galaxy S26 Ultra - 512GB Black", category: "Smartphones", stock: 14, status: "Low Stock" },
  { sku: "SMP-PIX-10", name: "Pixel 10 Pro Demo Unit (Carrier Test)", category: "Demo Units", stock: 8, status: "Sample Order" },
  { sku: "ACC-CHG-04", name: "65W GaN Fast Wall Charger", category: "Accessories", stock: 310, status: "In Stock" },
  { sku: "SMP-APL-02", name: "Retail Display Kit - Q4 Lineup", category: "Demo Units", stock: 4, status: "Sample Order" }
];



/**
 * Author: Mal
 * Date: 11/28/26
 * Description: defined an order object and an array of orders.
 */

let orders = {

}

const order = {
  items: [],
  isCompleted: false
};

// End


// DOM Elements
const loginScreen = document.getElementById("login-screen");
const dashboardScreen = document.getElementById("dashboard-screen");
const loginForm = document.getElementById("login-form");
const logoutBtn = document.getElementById("logout-btn");
const menuToggle = document.getElementById("menu-toggle");
const dropdownMenu = document.getElementById("dropdown-menu");

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const inventoryBody = document.getElementById("inventory-body");

const statItems = document.getElementById("stat-items");
const statOrders = document.getElementById("stat-orders");
const statCategories = document.getElementById("stat-categories");

const itemModal = document.getElementById("item-modal");
const quickAddBtn = document.getElementById("quick-add-btn");
const orderModalBtn = document.getElementById("order-btn");
const orderModal = document.getElementById("order-modal");
const closeOrderModalBtn = document.getElementById("close-order-modal-btn");
const openModalBtn = document.getElementById("open-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const addItemForm = document.getElementById("add-item-form");
const exportCsvBtn = document.getElementById("export-csv-btn");

onload = event => {
  isLogged = checkLocalStorage();
  if (isLogged) {
    loginScreen.classList.remove("active");
    dashboardScreen.classList.add("active");
    renderDashboard(inventoryData);
  }
}

// --- NAVIGATION & AUTH ---
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginScreen.classList.remove("active");
  dashboardScreen.classList.add("active");
  renderDashboard(inventoryData);
  // Logs in user
  activateLocalStorage();
});

logoutBtn.addEventListener("click", () => {
  dashboardScreen.classList.remove("active");
  loginScreen.classList.add("active");
  dropdownMenu.classList.add("hidden");
  // Logs out user
  removeLocalStorage();
});

menuToggle.addEventListener("click", () => {
  dropdownMenu.classList.toggle("hidden");
});

// --- RENDERING & STATS ---
function updateStats(data) {
  // 1. Total Items (sum of stock)
  const totalStock = data.reduce((sum, item) => sum + Number(item.stock), 0);
  statItems.textContent = totalStock;

  // 2. Orders (count of items marked as 'Sample Order')
  const sampleOrders = data.filter(item => item.status === "Sample Order").length;
  statOrders.textContent = sampleOrders;

  // 3. Categories (unique categories count)
  const uniqueCategories = new Set(data.map(item => item.category));
  statCategories.textContent = uniqueCategories.size;
}

function renderTable(data) {
  inventoryBody.innerHTML = "";

  if (data.length === 0) {
    inventoryBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 20px;">No matching records found.</td></tr>`;
    return;
  }

  data.forEach((item, index) => {
    const badgeClass = item.status.toLowerCase().replace(" ", "-");
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${item.sku}</strong></td>
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${item.stock}</td>
      <td><span class="badge ${badgeClass}">${item.status}</span></td>
      <td><button class="delete-btn" data-index="${index}">Remove</button></td>
    `;
    inventoryBody.appendChild(row);
  });

  // Attach delete handlers
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = e.target.getAttribute("data-index");
      inventoryData.splice(idx, 1);
      renderDashboard(inventoryData);
    });
  });
}

function renderDashboard(data) {
  updateStats(data);
  renderTable(data);
}

// --- SEARCH FUNCTIONALITY ---
function handleSearch() {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = inventoryData.filter(item =>
    item.sku.toLowerCase().includes(query) ||
    item.name.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query) ||
    item.status.toLowerCase().includes(query)
  );
  renderTable(filtered);
}

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keyup", handleSearch);

// --- ADD NEW ENTRY MODAL ---
[quickAddBtn, openModalBtn].forEach(btn => {
  btn.addEventListener("click", () => {
    itemModal.classList.remove("hidden");
    dropdownMenu.classList.add("hidden");
  });
});

orderModalBtn.addEventListener('click', (e) => {
  orderModal.classList.remove("hidden");
  displayOrderItems(inventoryData);
  dropdownMenu.classList.add("hidden");
});

closeOrderModalBtn.addEventListener('click', () => {
  orderModal.classList.add("hidden");
});

closeModalBtn.addEventListener("click", () => {
  itemModal.classList.add("hidden");
});

// Order items select

const divArea = document.querySelector('.items-list');
function displayOrderItems(data) {
  data.forEach((item, index) => {
    // ${item.sku}, ${item.name}, ${item.category}, ${item.stock}
    const html = `
      <div class="order-form-group">
        <div class="inline-form-group">
          <span>${item.name}</span>
          <input type="checkbox" class="order-items" />
        </div>

        <div>
            <input style="width: 100px;font-size: 12px;" type="number" step="1" min="1" name="${item.sku}-qty" placeholder="QTY" disabled>
        </div>
      </div>
    `;
    divArea.insertAdjacentHTML('afterbegin', html)
  });
}
// Order items select end


// 1. Listen on the static parent container
divArea.addEventListener('change', (e) => {
  // Check if the element that changed is one of the checkboxes
  if (e.target.matches('input[class="order-items"]')) {
    // Find the nearest .order-form-group wrapper and its quantity input
    const row = e.target.closest('.order-form-group');
    const qtyInput = row.querySelector('input[type="number"]');

    // Enable the QTY input when checked, disable when unchecked
    qtyInput.disabled = !e.target.checked;
    if (!e.target.checked) {
      qtyInput.value = '';
    }
  }
});


addItemForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newItem = {
    sku: document.getElementById("new-sku").value.trim().toUpperCase(),
    name: document.getElementById("new-name").value.trim(),
    category: document.getElementById("new-category").value,
    stock: parseInt(document.getElementById("new-stock").value, 10),
    status: document.getElementById("new-status").value
  };

  inventoryData.unshift(newItem);
  addItemForm.reset();
  itemModal.classList.add("hidden");
  renderDashboard(inventoryData);
});

// --- CSV EXPORT (Mimics SharePoint / Excel workflow) ---
exportCsvBtn.addEventListener("click", () => {
  const headers = ["SKU,Product Name,Category,Stock,Status"];
  const rows = inventoryData.map(item =>
    `"${item.sku}","${item.name}","${item.category}",${item.stock},"${item.status}"`
  );
  const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "project_archive_inventory.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});


// Handles basic login system with LocalStorage

// checks if user is currently logged in
function activateLocalStorage() {
  localStorage.setItem('isLoggedIn', true);
}

// if user is logged in, authentication will be skipped
function checkLocalStorage() {
  if (localStorage.getItem('isLoggedIn')) {
    return true;
  }
  return false;
}

// handles logout, localstorage is cleared
function removeLocalStorage() {
  localStorage.removeItem('isLoggedIn');
}
