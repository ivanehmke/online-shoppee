// CART ARRAY
let cart = [];

// ADD TO CART 
function addToCart(product) {
  if(confirm(`Add ${product} to cart?`)) {
    let item = cart.find(i => i.name === product);
    if(item) {
      item.qty += 1;
    } else {
      cart.push({name: product, qty: 1, price: getPrice(product)});
    }
    updateCart();
    alert(`${product} added to cart!`);
  }
}

// BUY NOW 
function buyNow(product) {
  if(confirm(`Buy ${product} now?`)) {
    let item = cart.find(i => i.name === product);
    if(item) {
      item.qty += 1;
    } else {
      cart.push({name: product, qty: 1, price: getPrice(product)});
    }
    updateCart();
    alert(`Thank you! ${product} added to cart. Proceed to checkout.`);
    var cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
    cartModal.show();
  }
}

// GET PRICE  (based on product name)
function getPrice(product) {
  switch(product) {
  
    case "Butter Croissant": return 120;
    case "Almond Croissant": return 140;
    case "Chocolate Croissant": return 145;
    case "Blueberry Muffin": return 100;
    case "Banana Muffin": return 100;
    case "Chocolate Muffin": return 105;
    case "Chocolate Cupcake": return 90;
    case "Vanilla Cupcake": return 90;
    case "Strawberry Cupcake": return 95;
    case "Apple Danish": return 130;
    case "Cherry Danish": return 135;
    case "Lemon Danish": return 125;
    case "Maple Croissant": return 150;
    case "Caramel Muffin": return 110;
    case "Matcha Cupcake": return 95;
    case "Raspberry Danish": return 140;
    case "Cinnamon Roll": return 125;
    case "Mocha Muffin": return 115;
    case "Lemon Cupcake": return 95;
    case "Pecan Danish": return 145;
    case "Strawberry Tart": return 150;

    default: return 0;
  }
}

// CART 
function updateCart() {
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');

  if(cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    cartCount.textContent = 0;
    cartTotal.textContent = "Total: ₱0";
    return;
  }

  let html = '<ul class="list-group">';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    html += `<li class="list-group-item d-flex justify-content-between align-items-center">
               ${item.name} x ${item.qty} <span>₱${item.price * item.qty}</span>
             </li>`;
  });
  html += '</ul>';
  cartItems.innerHTML = html;
  cartCount.textContent = cart.reduce((sum,i)=>sum+i.qty,0);
  cartTotal.textContent = `Total: ₱${total}`;
}

// CHECKOUT 
function checkout() {
  if(cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  let confirmCheckout = confirm("Proceed to checkout?");
  if(confirmCheckout) {
    alert("Thank you for your purchase!");
    cart = [];
    updateCart();
    var cartModal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
    cartModal.hide();
  }
}

// CATEGORY FILTER 
const categoryButtons = document.querySelectorAll('.category-btn');
const products = document.querySelectorAll('.product-card');

categoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.category;
    products.forEach(product => {
      if (category === "All" || product.dataset.category === category) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
});

// LEAFLET MAP
// ==================

const map = L.map('map').setView([10.6819, 122.5659], 13);

// Add tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: 'Map data © <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
}).addTo(map);


L.marker([10.673990596229986, 122.64109845709949])
  .addTo(map)
  .bindPopup("Ivan’s Puff & Stuff")
  .openPopup();


function resizeMap() {
  const mapElement = document.getElementById('map');
  if(window.innerWidth < 576) {
    mapElement.style.height = "250px";
  } else if(window.innerWidth >= 576 && window.innerWidth < 992) {
    mapElement.style.height = "320px";
  } else {
    mapElement.style.height = "500px";
  }
  map.invalidateSize();
}


window.addEventListener("load", resizeMap);
window.addEventListener("resize", resizeMap);


document.querySelectorAll('.accordion-button').forEach(btn => {
  btn.addEventListener('click', () => {
    setTimeout(resizeMap, 500);
  });
});

// SIGN UP FORM
document.getElementById('signupForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  alert(`Thank you for signing up, ${name}!`);
  document.getElementById('signupForm').reset();
  var signupModal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
  signupModal.hide();
});

// LOGIN FORM
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  alert(`Welcome back, ${email}!`);
  document.getElementById('loginForm').reset();
  var loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
  loginModal.hide();
});
// SEARCH FUNCTIONALITY 
document.getElementById('searchForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const products = document.querySelectorAll('.product-card');
  const searchResults = document.getElementById('searchResults');

  searchResults.innerHTML = ""; 
  if(query === "") {
    alert("Please type a product name to search!");
    return;
  }

  let matches = 0;

  products.forEach(product => {
    const title = product.querySelector('.card-title').textContent.toLowerCase();
    if(title.includes(query)) {
      matches++;
      
      const clone = product.cloneNode(true);
      clone.querySelectorAll('button').forEach(btn => {
        if(btn.textContent.includes("Add to Cart")) {
          btn.setAttribute("onclick", `addToCart('${product.querySelector('.card-title').textContent}')`);
        }
        if(btn.textContent.includes("Buy Now")) {
          btn.setAttribute("onclick", `buyNow('${product.querySelector('.card-title').textContent}')`);
        }
      });
      searchResults.appendChild(clone);
    }
  });

  if(matches === 0) {
    searchResults.innerHTML = "<p class='text-center'>No products found.</p>";
  }

  
  var searchModal = new bootstrap.Modal(document.getElementById('searchModal'));
  searchModal.show();
});
window.addEventListener("load", () => {
  setTimeout(() => {
    map.invalidateSize(true);
  }, 500);
});

window.addEventListener("resize", () => {
  map.invalidateSize(true);
});
document.querySelectorAll('.accordion-button').forEach(btn => {
  btn.addEventListener('click', () => {
    setTimeout(() => {
      map.invalidateSize(true);
    }, 500);
  });
});
