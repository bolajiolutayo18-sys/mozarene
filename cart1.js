// CART STATE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// TOGGLE CART
function toggleCart() {
  const cartEl = document.getElementById("miniCart");
  if (!cartEl) return;
  cartEl.classList.toggle("open");
}

// ADD TO CART (THIS IS THE IMPORTANT ONE)
function addToCart(name, price, img) {
  cart.push({ name, price, img });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
  toggleCart();
}

// UPDATE CART UI
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");

  if (!cartItems || !cartTotal || !cartCount) return;

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price;
    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}" style="width:50px;border-radius:5px;">
        <div>
          <p>${item.name}</p>
          <small>₦${item.price}</small>
        </div>
      </div>
    `;
  });

  cartTotal.textContent = total;
  cartCount.textContent = cart.length;
}

// LOAD CART ON PAGE LOAD
document.addEventListener("DOMContentLoaded", updateCart);
