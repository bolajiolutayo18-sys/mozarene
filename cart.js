let cart = JSON.parse(localStorage.getItem("mozareneCart")) || [];
let cartCount = 0;
let cartTotal = 0;

/* -------------------
   MENU & CART TOGGLE
-------------------- */
function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("show");
}

function toggleCart() {
  document.getElementById("miniCart").classList.toggle("show");
}

/* -------------------
   ADD TO CART
-------------------- */
function addToCart(name, price, image) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, image, qty: 1 });
  }

  saveCart();
  updateCart();
  toggleCart(); // open cart automatically
}

/* -------------------
   UPDATE CART UI
-------------------- */
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartTotalEl = document.getElementById("cartTotal");

  cartItems.innerHTML = "";
  cartTotal = 0;
  cartCount = 0;

  cart.forEach(item => {
    cartTotal += item.price * item.qty;
    cartCount += item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}">
        <div class="cart-item-details">
          <p>${item.name}</p>
          <p>₦${item.price}</p>

          <div class="cart-item-qty">
            <button onclick="changeQty('${item.name}', -1)">-</button>
            <input value="${item.qty}" readonly>
            <button onclick="changeQty('${item.name}', 1)">+</button>
          </div>
        </div>
      </div>
    `;
  });

  cartCountEl.innerText = cartCount;
  cartTotalEl.innerText = cartTotal;
}

/* -------------------
   CHANGE QUANTITY
-------------------- */
function changeQty(name, amount) {
  const item = cart.find(i => i.name === name);
  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.name !== name);
  }

  saveCart();
  updateCart();
}

/* -------------------
   SAVE CART
-------------------- */
function saveCart() {
  localStorage.setItem("mozareneCart", JSON.stringify(cart));
}

/* -------------------
   LOAD CART ON PAGE LOAD
-------------------- */
document.addEventListener("DOMContentLoaded", () => {
  updateCart();
});
