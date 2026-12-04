
const WHATSAPP_NUMBER = "919335589103, 7348374165";

const defaultProducts = [
  {
    id: 1,
    name: "Personalized Resin Keychain",
    category: "Resin Art",
    description: "Beautiful handmade personalized keychain.",
    price: 299,
    image: ""
  },
  {
    id: 2,
    name: "Resin Name Frame",
    category: "Personalized Gifts",
    description: "A special handmade name frame.",
    price: 799,
    image: ""
  },
  {
    id: 3,
    name: "Custom Resin Keepsake",
    category: "Keepsakes",
    description: "A timeless gift made specially for you.",
    price: 599,
    image: ""
  }
];

let products = JSON.parse(
  localStorage.getItem("luxeoraProducts") || "null"
) || defaultProducts;

let cart = JSON.parse(
  localStorage.getItem("luxeoraCart") || "[]"
);

const money = amount =>
  "₹" + Number(amount).toLocaleString("en-IN");

function saveData() {
  localStorage.setItem("luxeoraProducts", JSON.stringify(products));
  localStorage.setItem("luxeoraCart", JSON.stringify(cart));
}

function renderProducts() {
  const container = document.getElementById("products");
  if (!container) return;

  if (!products.length) {
    container.innerHTML = "<p>No products available yet.</p>";
    return;
  }

  container.innerHTML = products.map(product => `
    <article class="product">
      <div class="product-photo">
        ${
          product.image
            ? `<img src="${product.image}" alt="${product.name}">`
            : `<span class="placeholder">Luxeora Creations</span>`
        }
      </div>
      <div class="product-info">
        <small>${product.category || "Handcrafted"}</small>
        <h3>${product.name}</h3>
        <p>${product.description || ""}</p>
        <div class="product-bottom">
          <strong>${money(product.price)}</strong>
          <button class="add-btn" onclick="addToCart(${Number(product.id)})">
            ADD TO BAG
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => Number(p.id) === Number(id));
  if (!product) return;

  const item = cart.find(p => Number(p.id) === Number(id));

  if (item) {
    item.quantity++;
  } else {
    cart.push({...product, quantity: 1});
  }

  saveData();
  renderCart();
  alert("Product added to your bag!");
}

function removeFromCart(id) {
  cart = cart.filter(p => Number(p.id) !== Number(id));
  saveData();
  renderCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(p => Number(p.id) === Number(id));
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  saveData();
  renderCart();
}

function renderCart() {
  const count = document.getElementById("cartCount");
  const items = document.getElementById("cartItems");
  const total = document.getElementById("cartTotal");

  const quantity = cart.reduce((sum, p) => sum + p.quantity, 0);
  const amount = cart.reduce(
    (sum, p) => sum + Number(p.price) * p.quantity, 0
  );

  if (count) count.textContent = quantity;
  if (total) total.textContent = money(amount);

  if (items) {
    items.innerHTML = cart.map(p => `
      <div class="cart-line">
        <div>
          <strong>${p.name}</strong>
          <p>${money(p.price)} × ${p.quantity}</p>
          <button onclick="changeQuantity(${p.id}, -1)">−</button>
          <button onclick="changeQuantity(${p.id}, 1)">+</button>
        </div>
        <button onclick="removeFromCart(${p.id})">Remove</button>
      </div>
    `).join("") || "<p>Your bag is empty.</p>";
  }
}

function toggleCart() {
  document.getElementById("cart")?.classList.toggle("open");
  document.getElementById("scrim")?.classList.toggle("show");
}

const checkout = document.getElementById("checkout");

if (checkout) {
  checkout.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!cart.length) {
      alert("Your bag is empty!");
      return;
    }

    if (WHATSAPP_NUMBER === "91XXXXXXXXXX") {
      alert("Please add your WhatsApp number in store.js first.");
      return;
    }

    const form = new FormData(checkout);

    const name = form.get("name");
    const phone = form.get("phone");
    const address = form.get("address");

    const orderItems = cart.map(p =>
      `${p.name} x ${p.quantity} = ${money(p.price * p.quantity)}`
    ).join("\n");

    const total = cart.reduce(
      (sum, p) => sum + p.price * p.quantity, 0
    );

    const message =
`NEW ORDER - LUXEORA CREATIONS

Customer: ${name}
Phone: ${phone}
Address: ${address}

Products:
${orderItems}

Total: ${money(total)}

Payment preference: ${form.get("paymentMethod")}`;

    window.open(
      "https://wa.me/" + WHATSAPP_NUMBER +
      "?text=" + encodeURIComponent(message),
      "_blank"
    );
  });
}

const customLink = document.getElementById("customLink");

if (customLink) {
  customLink.href =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(
      "Hello Luxeora Creations! I want to request a custom order."
    );
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const phones = document.getElementById("phones");
if (phones) phones.textContent = "Contact us on WhatsApp";

renderProducts();
renderCart();
