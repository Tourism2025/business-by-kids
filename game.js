console.log("game.js loaded");

let year = 1;
let cash = 100;
let currentBusinessKey = null;

// Business definitions
const businesses = {
  lemonade: {
    name: "Lemonade Stand",
    fixedCost: 20,      // one-time setup
    variableCost: 1,    // per cup
    price: 3,           // per cup
    setupPaid: false
  },

  // Placeholders (we will implement next)
  book: { name: "Publish a Book" },
  events: { name: "Organize Events" },
  printing: { name: "3D Printing" },
  art: { name: "Sell Art" }
};

// Called from buttons in index.html
function selectBusiness(key) {
  currentBusinessKey = key;

  document.getElementById("businessSelect").style.display = "none";
  document.getElementById("game").style.display = "block";

  const b = businesses[key];
  document.getElementById("log").innerHTML =
    `<p>You started: <b>${b.name}</b></p>`;

  // UI (new design)
  const bizNameEl = document.getElementById("bizName");
  if (bizNameEl) bizNameEl.innerText = "Business: " + b.name;

  const lastNetEl = document.getElementById("lastNet");
  if (lastNetEl) lastNetEl.innerText = "—";
}

// Main turn button handler
function runYear() {
  if (!currentBusinessKey) {
    alert("Please choose a business first.");
    return;
  }

  const result = simulateYear(currentBusinessKey);

  cash += result.netCashChange;
  year++;

  // Update header badges (new design uses badges)
  const yearEl = document.getElementById("year");
  const cashEl = document.getElementById("cash");

  if (yearEl) yearEl.innerText = "Year " + year;
  if (cashEl) cashEl.innerText = "Cash: $" + cash;

  // KPI: Last year net
  const lastNetEl = document.getElementById("lastNet");
  if (lastNetEl) {
    const sign = result.netCashChange >= 0 ? "+$" : "-$";
    lastNetEl.innerText = sign + Math.abs(result.netCashChange);
  }

  // Optional status
  const statusEl = document.getElementById("status");
  if (statusEl) statusEl.innerText = cash <= 0 ? "At Risk" : "Playing";

  const log = document.getElementById("log");
  if (!log) return;

  log.innerHTML += `
    <p>
      <b>${result.title}</b><br>
      ${result.details}
      <br><br>
      Net change: ${result.netCashChange >= 0 ? "+" : ""}$${result.netCashChange}
    </p>
  `;

  // Auto-scroll log to bottom
  log.scrollTop = log.scrollHeight;
}

// Router: choose which business simulation runs
function simulateYear(key) {
  switch (key) {
    case "lemonade":
      return simulateLemonadeYear();
    case "book":
      return simulatePlaceholder("Book publishing is not implemented yet.");
    case "events":
      return simulatePlaceholder("Events are not implemented yet.");
    case "printing":
      return simulatePlaceholder("3D printing is not implemented yet.");
    case "art":
      return simulatePlaceholder("Art sales are not implemented yet.");
    default:
      return simulatePlaceholder("Unknown business.");
  }
}

// Lemonade simulation (real logic)
function simulateLemonadeYear() {
  const b = businesses.lemonade;

  let details = "";
  let netChange = 0;

  // Fixed cost once
  if (!b.setupPaid) {
    netChange -= b.fixedCost;
    b.setupPaid = true;
    details += `Setup cost (one-time): -$${b.fixedCost}<br>`;
  }

  // Stable demand: 20–40 cups
  const demand = randInt(20, 40);

  const revenue = demand * b.price;
  const variableCosts = demand * b.variableCost;
  const profit = revenue - variableCosts;

  netChange += profit;

  details += `Sold: ${demand} cups<br>`;
  details += `Price per cup: $${b.price}<br>`;
  details += `Revenue: $${revenue}<br>`;
  details += `Costs: -$${variableCosts}<br>`;
  details += `Profit: $${profit}<br>`;

  return {
    title: "Lemonade Stand — Year Result",
    details,
    netCashChange: netChange
  };
}

// Placeholder simulation
function simulatePlaceholder(message) {
  return {
    title: "Not ready yet",
    details: `${message}<br>(Choose Lemonade for now.)`,
    netCashChange: 0
  };
}

// Utility
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Hook button
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("runYearBtn");
  if (btn) btn.addEventListener("click", runYear);
});
