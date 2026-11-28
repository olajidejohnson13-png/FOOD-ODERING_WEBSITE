
let cart = [];

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  updateCart();
  toggleCart(true);
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  let count = 0;
  let total = 0;

  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    count += item.quantity;
    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <div>
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">
            ₦${(item.price * item.quantity).toLocaleString()}
          </div>
        </div>

        <div class="quantity-controls">
          <button onclick="changeQuantity(${index},-1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${index},1)">+</button>
        </div>
      </div>
    `;
  });

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="color:#888;padding:20px 0">Your cart is empty.</p>';
  }

  cartCount.textContent = count;
  cartTotal.textContent = "₦" + total.toLocaleString();
}

function changeQuantity(index, amount) {
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

function toggleCart(forceOpen) {
  const panel = document.getElementById("cart-panel");
  const overlay = document.getElementById("cart-overlay");

  if (forceOpen === true) {
    panel.classList.add("active");
    overlay.classList.add("active");
  } else {
    panel.classList.toggle("active");
    overlay.classList.toggle("active");
  }
}

function scrollToCart() {
  toggleCart(true);
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let summary = cart.map(item =>
    `${item.name} x ${item.quantity}`
  ).join("\n");

  let total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0);

  alert(
    "DEMO CHECKOUT\n\n" +
    summary +
    "\n\nTotal: ₦" + total.toLocaleString() +
    "\n\nThis is a demo. No real order or payment was made."
  );
}
