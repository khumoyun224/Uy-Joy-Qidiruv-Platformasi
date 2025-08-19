// Uylar ro‘yxati (ko‘proq uylar, real joylashuvlar bilan)
const houses = [
  { id: 1, title: "3 xonali uy", price: 400, location: [41.3111, 69.2797] },
  { id: 2, title: "2 xonali uy", price: 250, location: [41.3275, 69.2817] },
  { id: 3, title: "4 xonali uy", price: 600, location: [41.3150, 69.2950] },
  { id: 4, title: "Yangi qurilgan 2 xonali uy", price: 300, location: [41.3200, 69.2500] },
  { id: 5, title: "Shinam hovlili uy", price: 700, location: [41.3050, 69.2700] },
  { id: 6, title: "1 xonali kvartira", price: 200, location: [41.3180, 69.2800] },
  { id: 7, title: "Hasmiy kottej", price: 1200, location: [41.3300, 69.2600] },
  { id: 8, title: "3 xonali zamonaviy uy", price: 500, location: [41.3100, 69.3000] },
  { id: 9, title: "Hovlili uy (Chilonzor)", price: 650, location: [41.2850, 69.2100] }
];

// Uylarni chiqarish
function renderHouses(list) {
  const container = document.getElementById("houseList");
  container.innerHTML = "";
  list.forEach(h => {
    const card = document.createElement("div");
    card.className = "house-card";
    card.innerHTML = `
      <h3>${h.title}</h3>
      <p>Narx: ${h.price} $</p>
      <button onclick="saveFavorite(${h.id})">❤️ Sevimlilarga qo‘shish</button>
    `;
    container.appendChild(card);
  });
}
renderHouses(houses);

// Filtrlash
function filterHouses() {
  const min = parseInt(document.getElementById("minPrice").value) || 0;
  const max = parseInt(document.getElementById("maxPrice").value) || Infinity;
  const filtered = houses.filter(h => h.price >= min && h.price <= max);
  renderHouses(filtered);
}

// Sevimlilar
function saveFavorite(id) {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];
  if (!favs.includes(id)) favs.push(id);
  localStorage.setItem("favorites", JSON.stringify(favs));
  alert("✅ Sevimlilarga qo‘shildi!");
}

// Xarita
const map = L.map("mapid").setView([41.3111, 69.2797], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

houses.forEach(h => {
  L.marker(h.location).addTo(map).bindPopup(`${h.title}<br>${h.price} $`);
});





