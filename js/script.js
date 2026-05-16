// Menu Items Data
const menuItems = [
  { id: 1, name: "Beef Kacchi Biryani", price: 450, category: "Main Course", img: "https://via.placeholder.com/300x200/8B0000/fff?text=Kacchi+Biryani" },
  { id: 2, name: "Chicken Tikka Masala", price: 320, category: "Main Course", img: "https://via.placeholder.com/300x200/DC143C/fff?text=Chicken+Tikka" },
  { id: 3, name: "Grilled Salmon", price: 550, category: "Seafood", img: "https://via.placeholder.com/300x200/4682B4/fff?text=Grilled+Salmon" },
  { id: 4, name: "Butter Naan", price: 80, category: "Bread", img: "https://via.placeholder.com/300x200/F4A460/fff?text=Butter+Naan" },
  { id: 5, name: "Mango Lassi", price: 120, category: "Drinks", img: "https://via.placeholder.com/300x200/FFB6C1/fff?text=Mango+Lassi" },
  { id: 6, name: "Chocolate Lava Cake", price: 250, category: "Dessert", img: "https://via.placeholder.com/300x200/4B0082/fff?text=Lava+Cake" }
];

// Render Special Dishes on Home
function renderSpecialDishes() {
  const container = document.getElementById('special-dishes');
  if (!container) return;

  const special = menuItems.slice(0, 3);
  
  container.innerHTML = special.map(item => `
    <div class="col-md-4 mb-4">
      <div class="card h-100 shadow">
        <img src="${item.img}" class="card-img-top" alt="${item.name}">
        <div class="card-body">
          <h5 class="card-title">${item.name}</h5>
          <p class="text-success fw-bold">৳ ${item.price}</p>
          <button onclick="addToCart(${item.id})" class="btn btn-primary w-100">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Render Full Menu
function renderMenu() {
  const container = document.getElementById('menu-items');
  if (!container) return;

  container.innerHTML = menuItems.map(item => `
    <div class="col-md-6 col-lg-4 mb-4">
      <div class="card h-100">
        <img src="${item.img}" class="card-img-top" alt="${item.name}">
        <div class="card-body">
          <h5>${item.name}</h5>
          <p class="text-muted">${item.category}</p>
          <h4 class="text-success">৳ ${item.price}</h4>
          <button onclick="addToCart(${item.id})" class="btn btn-outline-primary w-100">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Simple Cart
let cart = [];

function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  cart.push(item);
  alert(`${item.name} added to cart!`);
  console.log(cart);
}

// Reservation Form
function handleReservation(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const guests = document.getElementById('guests').value;

  if (name && phone && date && time && guests) {
    alert(`🎉 Thank you ${name}!\nYour table for ${guests} persons has been booked successfully.\nDate: ${date} | Time: ${time}`);
    document.getElementById('reservationForm').reset();
  } else {
    alert("Please fill all fields!");
  }
}

// Contact Form
function contactForm(e) {
  e.preventDefault();
  const name = document.getElementById('cname').value;
  
  if (name) {
    alert(`Thank you ${name}!\nWe have received your message. Our team will contact you soon.`);
    e.target.reset();
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderSpecialDishes();
  renderMenu();
});