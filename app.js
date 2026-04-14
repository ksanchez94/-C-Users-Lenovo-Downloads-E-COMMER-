const products = [
  { id: 1, name: "Zapatos", price: 25, img: "img/zapatos.jpg" },
  { id: 2, name: "Camisa", price: 15, img: "img/camisa.jpg" },
  { id: 3, name: "Pantalón", price: 20, img: "img/pantalon.jpg" }
];

let cart = [];

const productContainer = document.getElementById("products");
const cartContainer = document.getElementById("cartItems");
const totalElement = document.getElementById("total");

/* MOSTRAR PRODUCTOS */
function renderProducts() {
  products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${p.id})">Agregar</button>
    `;

    productContainer.appendChild(div);
  });
}

/* AGREGAR AL CARRITO */
function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

/* ELIMINAR */
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

/* MOSTRAR CARRITO */
function renderCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.img}">
      <p>${item.name}</p>
      <p>Cantidad: ${item.quantity}</p>
      <p>$${item.price * item.quantity}</p>
      <button onclick="removeFromCart(${item.id})">❌</button>
    `;

    cartContainer.appendChild(div);
  });

  totalElement.textContent = total;
}

/* ===== PAGO ===== */
function abrirPago() {
  if (cart.length === 0) {
    alert("Carrito vacío");
    return;
  }
  document.getElementById("modalPago").style.display = "block";
}

function cerrarPago() {
  document.getElementById("modalPago").style.display = "none";
}

function procesarPago() {
  alert("Pago exitoso ✅");
  cart = [];
  renderCart();
  cerrarPago();
}

renderProducts();