/* ==========================================================
   Vacant Houses — UI Script
   Handles: Page navigation, house display, booking modal,
   and payment STK Push trigger
   Author: Mashud / GPT-5
   ========================================================== */

// ---------------------- DATA (sample) ----------------------
const houses = [
  {
    area: "Stage",
    name: "Blue Estate",
    price: 6500,
    image: "assets/images/blue-estate.jpg",
  },
  {
    area: "Chebarus",
    name: "Palm Court",
    price: 5500,
    image: "assets/images/palm-court.jpg",
  },
  {
    area: "Kesses",
    name: "Hill View",
    price: 7000,
    image: "assets/images/hill-view.jpg",
  },
  {
    area: "Mabs",
    name: "Sunny Apartments",
    price: 6000,
    image: "assets/images/sunny-apartments.jpg",
  },
  {
    area: "Annex",
    name: "Green Villa",
    price: 8000,
    image: "assets/images/green-villa.jpg",
  },
];

// ---------------------- NAVIGATION ----------------------
function navigateTo(area) {
  localStorage.setItem("selectedArea", area);
  window.location.href = "listings.html";
}

// ---------------------- LOAD HOUSES ----------------------
function loadHouses() {
  const area = localStorage.getItem("selectedArea");
  const container = document.getElementById("house-list");
  container.innerHTML = "";

  const filtered = houses.filter((h) => h.area === area);

  if (filtered.length === 0) {
    container.innerHTML = `<p>No vacant houses in ${area} currently.</p>`;
    return;
  }

  filtered.forEach((house) => {
    const card = document.createElement("div");
    card.className = "house-card";
    card.innerHTML = `
      <img src="${house.image}" alt="${house.name}" class="house-pic" />
      <h3>${house.name}</h3>
      <p><b>Area:</b> ${house.area}</p>
      <p><b>Rent:</b> KES ${house.price}</p>
      <button class="pay-btn" onclick="openBooking('${house.name}', ${house.price})">Book Now</button>
    `;
    container.appendChild(card);
  });

  document.getElementById("page-title").textContent = `Vacant Houses in ${area}`;
}

// ---------------------- BOOKING MODAL ----------------------
function openBooking(plotName, amount) {
  document.getElementById("booking-modal").classList.remove("hidden");
  document.getElementById("plot-name").textContent = plotName;
  document.getElementById("booking-amount").textContent = `KES ${amount}`;
  document.getElementById("booking-pay").setAttribute("data-plot", plotName);
  document.getElementById("booking-pay").setAttribute("data-amount", amount);
}

function closeBooking() {
  document.getElementById("booking-modal").classList.add("hidden");
}

// ---------------------- HANDLE PAYMENT ----------------------
async function initiatePayment() {
  const plot = document.getElementById("booking-pay").getAttribute("data-plot");
  const amount = parseInt(document.getElementById("booking-pay").getAttribute("data-amount"));
  const name = document.getElementById("book-name").value.trim();
  const phone = document.getElementById("book-phone").value.trim();

  if (!name || !phone) {
    alert("Please enter your name and phone number.");
    return;
  }

  // Include service fee (KES 257)
  const total = amount + 257;

  alert(`Processing payment of KES ${total} for ${plot}...`);

  // Send to backend (Daraja API)
  try {
    const response = await fetch("https://your-backend-domain.vercel.app/api/mpesa/stkpush", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone: phone.startsWith("254") ? phone : "254" + phone.slice(1),
        amount: total,
      }),
    });

    const data = await response.json();

    if (data.ResponseCode === "0") {
      alert("STK Push sent! Enter your M-Pesa PIN to complete payment.");
      closeBooking();
    } else {
      alert("Failed to initiate payment. Please try again.");
    }
  } catch (error) {
    console.error(error);
    alert("Error connecting to payment server.");
  }
}

// ---------------------- PROFILE DROPDOWN ----------------------
function toggleProfileMenu() {
  const menu = document.getElementById("profile-menu");
  menu.classList.toggle("hidden");
}

function logoutUser() {
  logout(); // from auth.js
}

// ---------------------- INITIAL LOAD ----------------------
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("house-list")) loadHouses();
});
