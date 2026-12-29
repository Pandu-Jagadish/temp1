// Load HTML components

async function loadComponent(id, file) {
  const response = await fetch(file);
  const html = await response.text();

  document.getElementById(id).innerHTML = html;
}

async function loadWebsite() {
  await loadComponent("navbar", "components/navbar.html");
  await loadComponent("hero", "components/hero.html");
  await loadComponent("products", "components/products.html");
  await loadComponent("cart", "components/cart.html");
  await loadComponent("footer", "components/footer.html");
}

// Shopping Cart

let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });

  updateCart();

  alert(name + " added to cart!");
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const totalElement = document.getElementById("total");

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";

    const name = document.createElement("span");

    name.textContent = item.name + " - ₹" + item.price.toLocaleString("en-IN");

    const remove = document.createElement("button");

    remove.textContent = "Remove";

    remove.onclick = () => {
      cart.splice(index, 1);

      updateCart();
    };

    div.append(name, remove);

    cartItems.appendChild(div);
  });

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  }

  cartCount.textContent = cart.length;

  totalElement.textContent = total.toLocaleString("en-IN");
}

// Navigation

function goToCart() {
  document.getElementById("cart").scrollIntoView({
    behavior: "smooth",
  });
}

function shopNow() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth",
  });
}

// Load website

loadWebsite();
