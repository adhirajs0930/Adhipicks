// Sample football products
const products = [
  { name: "Adidas Pro Football", price: 1200, img: "https://via.placeholder.com/200" },
  { name: "Nike Street Football", price: 999, img: "https://via.placeholder.com/200" },
  { name: "Puma Power Football", price: 1500, img: "https://via.placeholder.com/200" }
];

let cart = [];

// Display products
function displayProducts() {
  let list = document.getElementById("product-list");
  list.innerHTML = "";
  products.forEach((p, i) => {
    list.innerHTML += `
      <div class="product">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${i})">Add to Cart</button>
      </div>
    `;
  });
}

function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// Add to cart
function addToCart(i) {
  cart.push(products[i]);
  alert(products[i].name + " added to cart!");
}

// View cart
function viewCart() {
  document.getElementById("cart-section").style.display = "block";
  document.getElementById("checkout-section").style.display = "none";
  let list = document.getElementById("cart-items");
  list.innerHTML = "";
  cart.forEach((c, i) => {
    list.innerHTML += `<p>${c.name} - ₹${c.price}</p>`;
  });
}

// Checkout
function checkout() {
  document.getElementById("cart-section").style.display = "none";
  document.getElementById("checkout-section").style.display = "block";
}

// Place Order
function placeOrder(e) {
  e.preventDefault();
  let order = {
    name: document.getElementById("cust-name").value,
    phone: document.getElementById("cust-phone").value,
    address: document.getElementById("cust-address").value,
    payment: document.getElementById("cust-payment").value,
    items: cart,
    status: "Pending"
  };

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  alert("Order placed successfully!");
  cart = [];
  document.getElementById("checkout-section").style.display = "none";
}
displayProducts();
