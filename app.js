// ---------------- BURRITO BYTES MENU ----------------
const burritoBytesMenu = {
  burrito: [
    { name: "Chicken & Fries Burrito", price: 145 },
    { name: "Sausage & Egg Burrito", price: 135 },
    { name: "Beef Burrito", price: 155 },
    { name: "Pork Burrito", price: 145 }
  ],

  birria: [
    { name: "Beef Birria (1 piece)", price: 180 },
    { name: "Beef Birria (2 pieces)", price: 260 },
    { name: "Chicken Birria (1 piece)", price: 180 },
    { name: "Chicken Birria (2 pieces)", price: 260 }
  ],

  quesadilla: [
    { name: "Beef Quesadilla", price: 130 },
    { name: "Chicken Quesadilla", price: 120 },
    { name: "Cheesy Quesadilla", price: 100 },
    { name: "Spinach Quesadilla", price: 140 }
  ]
};


// ---------------- DISPLAY MENU ----------------
function loadMenu() {
  const menuSection = document.getElementById("menu");

  const html = `
    <h2>🌯 Burrito</h2>
    <div class="grid">
      ${burritoBytesMenu.burrito.map(item =>
        `<div class="card">
           <h3>${item.name}</h3>
           <p class="price">₱${item.price}</p>
         </div>`
      ).join("")}
    </div>

    <h2>🌮 Birria Tacos</h2>
    <div class="grid">
      ${burritoBytesMenu.birria.map(item =>
        `<div class="card">
           <h3>${item.name}</h3>
           <p class="price">₱${item.price}</p>
         </div>`
      ).join("")}
    </div>

    <h2>🧀 Quesadilla</h2>
    <div class="grid">
      ${burritoBytesMenu.quesadilla.map(item =>
        `<div class="card">
           <h3>${item.name}</h3>
           <p class="price">₱${item.price}</p>
         </div>`
      ).join("")}
    </div>
  `;

  menuSection.innerHTML = html;
}

loadMenu();


// ---------------- INSTALL PWA ----------------
let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;

  // Show your custom install button
  const installBtn = document.getElementById("installBtn");
  installBtn.style.display = "block";

  installBtn.addEventListener("click", async () => {
    installBtn.style.display = "none";
    deferredPrompt.prompt();

    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
  });
});

// ---------------- REGISTER SW ----------------
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
