
const products = [
  {
    id: 1,
    name: "Personalized Resin Keychain",
    category: "Resin Art",
    price: 299,
    description: "A beautiful custom name keychain."
  },
  {
    id: 2,
    name: "Resin Photo Frame",
    category: "Keepsakes",
    price: 799,
    description: "Preserve your favourite memories."
  },
  {
    id: 3,
    name: "Customized Name Plate",
    category: "Personalized Gifts",
    price: 999,
    description: "A handcrafted personalized creation."
  },
  {
    id: 4,
    name: "Resin Jewellery Set",
    category: "Resin Art",
    price: 599,
    description: "Elegant handmade resin jewellery."
  }
];

let cart = [];

const money = amount =>
  "₹" + amount.toLocaleString("en-IN");

function renderProducts() {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-image">
        <span>${product.category}</span>
      </div>
      <div class="product-info">
        <p>${product.category}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <strong>${money(product.price)}</strong>
        <button class="gold-btn full" onclick="addToCart(${product.id})">
          Add to Bag
        </button>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  updateCount();
}

function updateCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const element = document.getElementById("cartCount");
  if (element) element.textContent = count;
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const totalElement = document.getElementById("cartTotal");

  if (container) {
    container.innerHTML = cart.length
      ? cart.map(item => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <p>${money(item.price)} × ${item.quantity}</p>
          </div>
          <button type="button" onclick="removeFromCart(${item.id})">
            Remove
          </button>
        </div>
      `).join("")
      : "<p>Your bag is empty.</p>";
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  if (totalElement) totalElement.textContent = money(total);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
  updateCount();
}

function toggleCart() {
  document.getElementById("cart")?.classList.toggle("open");
  document.getElementById("scrim")?.classList.toggle("show");
}

document.getElementById("checkout")?.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!cart.length) {
    alert("Your bag is empty. Please add a product first.");
    return;
  }

  alert("Your cart is ready. WhatsApp order details and payment integration still need to be configured by the owner.");
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

renderProducts();
renderCart();
updateCount();
