const token = localStorage.getItem("token");
const baseURL = "https://your-backend-domain.com/api";

document.querySelectorAll(".area").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const area = btn.dataset.area;
    document.getElementById("houses").classList.remove("hidden");
    document.getElementById("area-title").textContent = `${area} Houses`;

    const res = await fetch(`${baseURL}/houses?area=${area}`);
    const houses = await res.json();

    const list = document.getElementById("house-list");
    list.innerHTML = "";
    houses.forEach((h) => {
      const card = document.createElement("div");
      card.classList.add("house-card");
      card.innerHTML = `
        <img src="${h.image}" alt="${h.name}" />
        <h3>${h.name}</h3>
        <p>Rent: KES ${h.price}</p>
        <button class="book-btn" data-id="${h._id}">Book</button>
      `;
      list.appendChild(card);
    });

    document.querySelectorAll(".book-btn").forEach((b) =>
      b.addEventListener("click", async (e) => {
        const id = e.target.dataset.id;
        const phone = prompt("Enter your M-Pesa number (254...):");
        if (!phone) return;

        const res = await fetch(`${baseURL}/mpesa/stkpush`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ houseId: id, phone }),
        });
        const data = await res.json();
        alert(data.message || "Payment initiated. Check your phone.");
      })
    );
  });
});
