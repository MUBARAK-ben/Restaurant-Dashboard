// Initial Menu Catalog
let menuItems = [
  { id: "M1", name: "Smoky Jollof Rice & Grilled Chicken", category: "Mains & Grills", prepMins: 18, cost: 2400, price: 6500, inStock: true, soldToday: 28 },
  { id: "M2", name: "Pounded Yam & Egusi Soup (Assorted)", category: "Swallow & Soups", prepMins: 20, cost: 2900, price: 7500, inStock: true, soldToday: 22 },
  { id: "M3", name: "Peppered Croaker Fish & Plantain", category: "Mains & Grills", prepMins: 25, cost: 4200, price: 10500, inStock: true, soldToday: 15 },
  { id: "M4", name: "Asun (Spicy Grilled Goat Meat)", category: "Starters & Sides", prepMins: 15, cost: 2100, price: 5500, inStock: true, soldToday: 31 },
  { id: "M5", name: "Seafood Okra & Semovita", category: "Swallow & Soups", prepMins: 22, cost: 3800, price: 9500, inStock: false, soldToday: 9 },
  { id: "M6", name: "Chapman Classic Pitcher", category: "Drinks", prepMins: 5, cost: 1100, price: 4000, inStock: true, soldToday: 34 },
  { id: "M7", name: "Fresh Zobo & Pineapple Infusion", category: "Drinks", prepMins: 4, cost: 600, price: 2200, inStock: true, soldToday: 40 }
];

// Initial Live Orders
let orders = [
  {
    id: "ORD-401",
    channel: "Dine-In",
    target: "Table 4",
    guest: "Dr. Musa",
    status: "Pending",
    paymentMethod: "POS Card",
    timeAgo: "4 mins ago",
    note: "Extra pepper sauce on the side",
    items: [
      { name: "Smoky Jollof Rice & Grilled Chicken", qty: 2, price: 6500 },
      { name: "Chapman Classic Pitcher", qty: 1, price: 4000 }
    ]
  },
  {
    id: "ORD-402",
    channel: "Takeaway",
    target: "Counter Pickup",
    guest: "Zainab A.",
    status: "Preparing",
    paymentMethod: "Bank Transfer",
    timeAgo: "12 mins ago",
    note: "",
    items: [
      { name: "Pounded Yam & Egusi Soup (Assorted)", qty: 1, price: 7500 },
      { name: "Fresh Zobo & Pineapple Infusion", qty: 2, price: 2200 }
    ]
  },
  {
    id: "ORD-403",
    channel: "Delivery",
    target: "Wuse II, Abuja",
    guest: "Emeka O.",
    status: "Ready",
    paymentMethod: "Bank Transfer",
    timeAgo: "19 mins ago",
    note: "Call rider upon dispatch",
    items: [
      { name: "Peppered Croaker Fish & Plantain", qty: 1, price: 10500 },
      { name: "Asun (Spicy Grilled Goat Meat)", qty: 1, price: 5500 }
    ]
  },
  {
    id: "ORD-399",
    channel: "Dine-In",
    target: "Table 2",
    guest: "Hajiya Maryam",
    status: "Completed",
    paymentMethod: "POS Card",
    timeAgo: "45 mins ago",
    note: "",
    items: [
      { name: "Smoky Jollof Rice & Grilled Chicken", qty: 3, price: 6500 },
      { name: "Fresh Zobo & Pineapple Infusion", qty: 3, price: 2200 }
    ]
  },
  {
    id: "ORD-400",
    channel: "Dine-In",
    target: "Table 7",
    guest: "Mr. & Mrs. Bello",
    status: "Completed",
    paymentMethod: "Cash",
    timeAgo: "1 hr ago",
    note: "",
    items: [
      { name: "Peppered Croaker Fish & Plantain", qty: 2, price: 10500 },
      { name: "Chapman Classic Pitcher", qty: 1, price: 4000 }
    ]
  }
];

// Initial Floor Plan Tables
let tables = [
  { id: "T1", label: "Table 1", seats: 2, zone: "Main Hall", status: "Available" },
  { id: "T2", label: "Table 2", seats: 4, zone: "Main Hall", status: "Available" },
  { id: "T3", label: "Table 3", seats: 4, zone: "Main Hall", status: "Reserved" },
  { id: "T4", label: "Table 4", seats: 6, zone: "Main Hall", status: "Occupied" },
  { id: "T5", label: "Table 5", seats: 2, zone: "Window", status: "Available" },
  { id: "T6", label: "Table 6", seats: 8, zone: "VIP Lounge", status: "Reserved" },
  { id: "T7", label: "Table 7", seats: 4, zone: "Garden Terrace", status: "Occupied" },
  { id: "T8", label: "Table 8", seats: 6, zone: "Garden Terrace", status: "Available" }
];

// Initial Reservations
let reservations = [
  { id: "RES-12", guest: "Alhaji Suleiman", phone: "0803 111 2233", guests: 4, time: "1:30 PM", table: "Table 3", occasion: "Business Lunch", checkedIn: false },
  { id: "RES-13", guest: "Chioma Nwosu", phone: "0812 445 8899", guests: 8, time: "7:00 PM", table: "Table 6", occasion: "Birthday Dinner", checkedIn: false },
  { id: "RES-14", guest: "Tunde Bakare", phone: "0706 900 1212", guests: 2, time: "8:15 PM", table: "Table 5", occasion: "Anniversary", checkedIn: false }
];

// Filter State
let activeChannel = "all";
let activeMenuCategory = "all";

// Helpers
function formatNaira(num) {
  return "₦" + Number(num).toLocaleString("en-NG");
}

function getOrderTotal(order) {
  return order.items.reduce((sum, item) => sum + item.qty * item.price, 0);
}

// Live Clock
function updateClock() {
  const now = new Date();
  document.getElementById("liveClock").textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}
setInterval(updateClock, 1000);
updateClock();

// Navigation Tabs
const VIEW_META = {
  orders: {
    title: "Live Orders & Kitchen Queue",
    subtitle: "Manage incoming dine-in, takeaway, and delivery tickets in real time."
  },
  menu: {
    title: "Menu & Stock Control",
    subtitle: "Toggle out-of-stock dishes immediately and monitor profit margins."
  },
  reservations: {
    title: "Floor Plan & Reservations",
    subtitle: "Track table occupancy and check in arriving guests."
  },
  sales: {
    title: "Sales & Shift Reconciliation",
    subtitle: "Analyze revenue across payment channels and top-performing dishes."
  }
};

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.add("hidden"));
    document.getElementById(`tab-${tab}`).classList.remove("hidden");

    document.getElementById("viewTitle").textContent = VIEW_META[tab].title;
    document.getElementById("viewSubtitle").textContent = VIEW_META[tab].subtitle;
  });
});

// Update Top KPI Strip
function updateKPIs() {
  const completedOrders = orders.filter((o) => o.status === "Completed");
  const activeOrders = orders.filter((o) => o.status !== "Completed");

  const totalRevenue = completedOrders.reduce((sum, o) => sum + getOrderTotal(o), 0);
  const allRevenue = orders.reduce((sum, o) => sum + getOrderTotal(o), 0);
  const aov = orders.length ? Math.round(allRevenue / orders.length) : 0;

  const busyTables = tables.filter((t) => t.status !== "Available").length;

  document.getElementById("kpiRevenue").textContent = formatNaira(totalRevenue);
  document.getElementById("kpiActiveOrders").textContent = activeOrders.length;
  document.getElementById("activeOrdersBadge").textContent = activeOrders.length;
  document.getElementById("kpiAov").textContent = formatNaira(aov);
  document.getElementById("kpiOccupancy").textContent = `${busyTables} / ${tables.length}`;
}

// Render Live Orders Kanban
const NEXT_STATUS = {
  Pending: { next: "Preparing", label: "Accept & Cook" },
  Preparing: { next: "Ready", label: "Mark Ready" },
  Ready: { next: "Completed", label: "Complete & Pay" }
};

function renderOrders() {
  const query = document.getElementById("orderSearchInput").value.trim().toLowerCase();
  const statuses = ["Pending", "Preparing", "Ready", "Completed"];

  statuses.forEach((status) => {
    const colEl = document.getElementById(`col-${status}`);
    const countEl = document.getElementById(`count-${status}`);

    const list = orders.filter((o) => {
      const matchStatus = o.status === status;
      const matchChannel = activeChannel === "all" || o.channel === activeChannel;
      const matchQuery =
        !query ||
        o.id.toLowerCase().includes(query) ||
        o.target.toLowerCase().includes(query) ||
        o.guest.toLowerCase().includes(query);
      return matchStatus && matchChannel && matchQuery;
    });

    countEl.textContent = list.length;

    colEl.innerHTML = list
      .map((order) => {
        const total = getOrderTotal(order);
        const action = NEXT_STATUS[order.status];

        return `
          <article class="ticket-card">
            <div class="ticket-top">
              <span class="ticket-id">${order.id}</span>
              <span class="channel-tag">${order.channel}</span>
            </div>
            <div class="ticket-meta">
              <strong>${order.target}</strong> &bull; ${order.guest} &bull; ${order.timeAgo}
            </div>
            <ul class="ticket-items">
              ${order.items
                .map(
                  (i) => `
                  <li>
                    <span>${i.qty}x ${i.name}</span>
                    <span>${formatNaira(i.qty * i.price)}</span>
                  </li>
                `
                )
                .join("")}
            </ul>
            ${order.note ? `<div class="ticket-note">Note: ${order.note}</div>` : ""}
            <div class="ticket-bottom">
              <div>
                <strong>${formatNaira(total)}</strong>
                <small class="muted-text" style="display:block">${order.paymentMethod}</small>
              </div>
              ${
                action
                  ? `<button type="button" class="btn btn-accent btn-sm" data-advance-order="${order.id}">${action.label}</button>`
                  : `<span class="muted-text" style="color:var(--success);font-weight:700">Paid ✓</span>`
              }
            </div>
          </article>
        `;
      })
      .join("");
  });
}

// Render Menu Table
function renderMenu() {
  const tbody = document.getElementById("menuTableBody");
  const filtered = menuItems.filter(
    (item) => activeMenuCategory === "all" || item.category === activeMenuCategory
  );

  tbody.innerHTML = filtered
    .map((item) => {
      const marginPct = Math.round(((item.price - item.cost) / item.price) * 100);
      return `
        <tr>
          <td>
            <strong>${item.name}</strong>
            ${!item.inStock ? '<span style="color:var(--danger);font-size:0.78rem;font-weight:700;margin-left:0.4rem">(86 / Out of Stock)</span>' : ""}
          </td>
          <td>${item.category}</td>
          <td>${item.prepMins} mins</td>
          <td>${formatNaira(item.cost)}</td>
          <td><strong>${formatNaira(item.price)}</strong></td>
          <td><span style="color:var(--success);font-weight:700">${marginPct}%</span></td>
          <td>
            <label class="switch" aria-label="Toggle availability for ${item.name}">
              <input type="checkbox" ${item.inStock ? "checked" : ""} data-toggle-stock="${item.id}" />
              <span class="slider"></span>
            </label>
          </td>
        </tr>
      `;
    })
    .join("");
}

// Render Floor Plan & Reservations
function renderTablesAndReservations() {
  const floorGrid = document.getElementById("floorGrid");
  floorGrid.innerHTML = tables
    .map(
      (t) => `
      <div class="table-tile ${t.status}" data-cycle-table="${t.id}" title="Click to change status">
        <strong>${t.label}</strong>
        <span>${t.seats} Seats &bull; ${t.zone}</span>
        <span>${t.status}</span>
      </div>
    `
    )
    .join("");

  const resList = document.getElementById("reservationList");
  resList.innerHTML = reservations
    .map(
      (r) => `
      <div class="res-card">
        <div>
          <strong>${r.guest} (${r.guests} Guests)</strong>
          <div class="muted-text">${r.time} &bull; ${r.table} &bull; ${r.occasion}</div>
          <small class="muted-text">${r.phone}</small>
        </div>
        ${
          r.checkedIn
            ? `<span style="color:var(--success);font-weight:700;font-size:0.85rem">Seated ✓</span>`
            : `<button type="button" class="btn btn-primary btn-sm" data-checkin-res="${r.id}">Check In</button>`
        }
      </div>
    `
    )
    .join("");
}

// Render Sales Reports
function renderSales() {
  const paidOrders = orders.filter((o) => o.status === "Completed");
  const totalSales = paidOrders.reduce((sum, o) => sum + getOrderTotal(o), 0) || 1;

  // Payment breakdown
  const payTotals = { "POS Card": 0, "Bank Transfer": 0, Cash: 0 };
  paidOrders.forEach((o) => {
    payTotals[o.paymentMethod] = (payTotals[o.paymentMethod] || 0) + getOrderTotal(o);
  });

  document.getElementById("paymentBreakdown").innerHTML = Object.entries(payTotals)
    .map(([method, amount]) => {
      const pct = Math.round((amount / totalSales) * 100);
      return `
        <div class="bar-row">
          <div class="bar-label">
            <span>${method}</span>
            <span>${formatNaira(amount)} (${pct}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join("");

  // Channel breakdown
  const chanTotals = { "Dine-In": 0, Takeaway: 0, Delivery: 0 };
  paidOrders.forEach((o) => {
    chanTotals[o.channel] = (chanTotals[o.channel] || 0) + getOrderTotal(o);
  });

  document.getElementById("channelBreakdown").innerHTML = Object.entries(chanTotals)
    .map(([channel, amount]) => {
      const pct = Math.round((amount / totalSales) * 100);
      return `
        <div class="bar-row">
          <div class="bar-label">
            <span>${channel}</span>
            <span>${formatNaira(amount)} (${pct}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct}%;background:var(--info)"></div>
          </div>
        </div>
      `;
    })
    .join("");

  // Top Items
  const sortedMenu = [...menuItems].sort((a, b) => b.soldToday * b.price - a.soldToday * a.price).slice(0, 5);
  document.getElementById("topItemsBody").innerHTML = sortedMenu
    .map(
      (item, idx) => `
      <tr>
        <td><strong>#${idx + 1}</strong></td>
        <td>${item.name}</td>
        <td>${item.category}</td>
        <td>${item.soldToday}</td>
        <td><strong>${formatNaira(item.soldToday * item.price)}</strong></td>
      </tr>
    `
    )
    .join("");
}

// Modal Helpers
const appModal = document.getElementById("appModal");
const modalHeading = document.getElementById("modalHeading");
const modalContent = document.getElementById("modalContent");

function openModal(heading, html) {
  modalHeading.textContent = heading;
  modalContent.innerHTML = html;
  appModal.classList.remove("hidden");
}

function closeModal() {
  appModal.classList.add("hidden");
}

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
appModal.addEventListener("click", (e) => {
  if (e.target === appModal) closeModal();
});

// Create New Order Modal
document.getElementById("openNewOrderBtn").addEventListener("click", () => {
  const availableDishes = menuItems.filter((m) => m.inStock);

  openModal(
    "Create New POS Order",
    `
      <form id="newOrderForm" class="form-stack">
        <div>
          <label>Order Channel</label>
          <select name="channel" required>
            <option value="Dine-In">Dine-In</option>
            <option value="Takeaway">Takeaway</option>
            <option value="Delivery">Delivery</option>
          </select>
        </div>
        <div>
          <label>Table # or Delivery Address</label>
          <input type="text" name="target" placeholder="e.g. Table 5 or Maitama" required />
        </div>
        <div>
          <label>Guest Name</label>
          <input type="text" name="guest" placeholder="Guest name" required />
        </div>
        <div>
          <label>Select Dish (In-Stock Only)</label>
          <select name="dishId" required>
            ${availableDishes.map((d) => `<option value="${d.id}">${d.name} — ${formatNaira(d.price)}</option>`).join("")}
          </select>
        </div>
        <div>
          <label>Quantity</label>
          <input type="number" name="qty" min="1" max="20" value="1" required />
        </div>
        <div>
          <label>Payment Method</label>
          <select name="paymentMethod">
            <option value="POS Card">POS Card</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cash">Cash</option>
          </select>
        </div>
        <div>
          <label>Kitchen Note (Optional)</label>
          <input type="text" name="note" placeholder="Allergies, spice level, etc." />
        </div>
        <button type="submit" class="btn btn-accent">Send Ticket to Kitchen</button>
      </form>
    `
  );

  document.getElementById("newOrderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const dish = menuItems.find((m) => m.id === fd.get("dishId"));
    const qty = Number(fd.get("qty"));

    const newTicket = {
      id: "ORD-" + (400 + orders.length + 1),
      channel: fd.get("channel"),
      target: fd.get("target"),
      guest: fd.get("guest"),
      status: "Pending",
      paymentMethod: fd.get("paymentMethod"),
      timeAgo: "Just now",
      note: fd.get("note"),
      items: [{ name: dish.name, qty, price: dish.price }]
    };

    dish.soldToday += qty;
    orders.unshift(newTicket);
    closeModal();
    refreshAll();
  });
});

// Create New Menu Dish Modal
document.getElementById("openNewMenuBtn").addEventListener("click", () => {
  openModal(
    "Add New Menu Item",
    `
      <form id="newMenuForm" class="form-stack">
        <div>
          <label>Dish Name</label>
          <input type="text" name="name" placeholder="e.g. Grilled Tilapia & Yam Chips" required />
        </div>
        <div>
          <label>Category</label>
          <select name="category">
            <option value="Mains & Grills">Mains &amp; Grills</option>
            <option value="Swallow & Soups">Swallow &amp; Soups</option>
            <option value="Starters & Sides">Starters &amp; Sides</option>
            <option value="Drinks">Drinks</option>
          </select>
        </div>
        <div>
          <label>Prep Time (Minutes)</label>
          <input type="number" name="prepMins" value="15" min="1" required />
        </div>
        <div>
          <label>Ingredient Cost Price (₦)</label>
          <input type="number" name="cost" value="2500" min="100" required />
        </div>
        <div>
          <label>Selling Price (₦)</label>
          <input type="number" name="price" value="6500" min="100" required />
        </div>
        <button type="submit" class="btn btn-primary">Save Dish to Menu</button>
      </form>
    `
  );

  document.getElementById("newMenuForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    menuItems.push({
      id: "M" + (menuItems.length + 1),
      name: fd.get("name"),
      category: fd.get("category"),
      prepMins: Number(fd.get("prepMins")),
      cost: Number(fd.get("cost")),
      price: Number(fd.get("price")),
      inStock: true,
      soldToday: 0
    });
    closeModal();
    refreshAll();
  });
});

// Create Reservation Modal
document.getElementById("openNewReservationBtn").addEventListener("click", () => {
  openModal(
    "Book Table Reservation",
    `
      <form id="newResForm" class="form-stack">
        <div>
          <label>Guest Full Name</label>
          <input type="text" name="guest" required />
        </div>
        <div>
          <label>Phone Number</label>
          <input type="tel" name="phone" placeholder="080..." required />
        </div>
        <div>
          <label>Party Size</label>
          <input type="number" name="guests" value="4" min="1" max="20" required />
        </div>
        <div>
          <label>Arrival Time</label>
          <input type="text" name="time" placeholder="e.g. 7:30 PM" required />
        </div>
        <div>
          <label>Assign Table</label>
          <select name="table">
            ${tables.map((t) => `<option value="${t.label}">${t.label} (${t.seats} seats - ${t.status})</option>`).join("")}
          </select>
        </div>
        <div>
          <label>Occasion / Note</label>
          <input type="text" name="occasion" placeholder="Birthday, Family Dinner, etc." />
        </div>
        <button type="submit" class="btn btn-primary">Confirm Reservation</button>
      </form>
    `
  );

  document.getElementById("newResForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const chosenTableLabel = fd.get("table");

    reservations.unshift({
      id: "RES-" + (15 + reservations.length),
      guest: fd.get("guest"),
      phone: fd.get("phone"),
      guests: Number(fd.get("guests")),
      time: fd.get("time"),
      table: chosenTableLabel,
      occasion: fd.get("occasion") || "Standard Dining",
      checkedIn: false
    });

    const tableObj = tables.find((t) => t.label === chosenTableLabel);
    if (tableObj && tableObj.status === "Available") {
      tableObj.status = "Reserved";
    }

    closeModal();
    refreshAll();
  });
});

// Delegated Interactions
document.addEventListener("click", (e) => {
  // Advance Order Status
  const advanceBtn = e.target.closest("[data-advance-order]");
  if (advanceBtn) {
    const order = orders.find((o) => o.id === advanceBtn.dataset.advanceOrder);
    if (order && NEXT_STATUS[order.status]) {
      order.status = NEXT_STATUS[order.status].next;
      refreshAll();
    }
    return;
  }

  // Cycle Table Status
  const tableTile = e.target.closest("[data-cycle-table]");
  if (tableTile) {
    const table = tables.find((t) => t.id === tableTile.dataset.cycleTable);
    if (table) {
      const cycle = { Available: "Occupied", Occupied: "Reserved", Reserved: "Available" };
      table.status = cycle[table.status];
      refreshAll();
    }
    return;
  }

  // Check-In Reservation
  const checkinBtn = e.target.closest("[data-checkin-res]");
  if (checkinBtn) {
    const res = reservations.find((r) => r.id === checkinBtn.dataset.checkinRes);
    if (res) {
      res.checkedIn = true;
      const tbl = tables.find((t) => t.label === res.table);
      if (tbl) tbl.status = "Occupied";
      refreshAll();
    }
  }
});

// Menu Stock Switch
document.addEventListener("change", (e) => {
  if (e.target.matches("[data-toggle-stock]")) {
    const item = menuItems.find((m) => m.id === e.target.dataset.toggleStock);
    if (item) {
      item.inStock = e.target.checked;
      renderMenu();
    }
  }
});

// Channel & Category Filter Pills
document.getElementById("orderChannelFilters").addEventListener("click", (e) => {
  const pill = e.target.closest("[data-channel]");
  if (!pill) return;
  document.querySelectorAll("#orderChannelFilters .pill").forEach((p) => p.classList.remove("active"));
  pill.classList.add("active");
  activeChannel = pill.dataset.channel;
  renderOrders();
});

document.getElementById("menuCategoryFilters").addEventListener("click", (e) => {
  const pill = e.target.closest("[data-category]");
  if (!pill) return;
  document.querySelectorAll("#menuCategoryFilters .pill").forEach((p) => p.classList.remove("active"));
  pill.classList.add("active");
  activeMenuCategory = pill.dataset.category;
  renderMenu();
});

document.getElementById("orderSearchInput").addEventListener("input", renderOrders);

// Master Refresh
function refreshAll() {
  updateKPIs();
  renderOrders();
  renderMenu();
  renderTablesAndReservations();
  renderSales();
}

refreshAll();