document.addEventListener("DOMContentLoaded", function () {

  let phones = JSON.parse(localStorage.getItem("phones")) || [];
  let list = document.getElementById("product-list");

  // ================= RENDER =================
  function render(data) {
    if (!list) return;

    if (data.length === 0) {
      list.innerHTML = "<p>Không có sản phẩm nào</p>";
      return;
    }

    list.innerHTML = data.map(p => `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">${p.price.toLocaleString()} VNĐ</p>
        <button onclick="location.href='detail.html?id=${p.id}'">
          Xem chi tiết
        </button>
      </div>
    `).join("");
  }

  render(phones);

  // ================= FILTER =================
  window.filterProducts = function () {

    let search = document.getElementById("searchInput")?.value.toLowerCase() || "";
    let brand = document.getElementById("brandFilter")?.value || "all";
    let priceRange = document.getElementById("priceRange")?.value || "all";
    let sort = document.getElementById("sortPrice")?.value || "default";

    let filtered = phones.filter(p => {

      let matchSearch = p.name.toLowerCase().includes(search);
      let matchBrand = brand === "all" || p.brand === brand;

      let matchPrice = true;
      if (priceRange !== "all") {
        let [min, max] = priceRange.split("-").map(Number);
        matchPrice = p.price >= min && p.price < max;
      }

      return matchSearch && matchBrand && matchPrice;
    });

    if (sort === "asc") filtered.sort((a, b) => a.price - b.price);
    if (sort === "desc") filtered.sort((a, b) => b.price - a.price);

    render(filtered);
  };

  // ================= CART BADGE =================
  function updateBadge() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = cart.reduce((sum, p) => sum + (p.quantity || 0), 0);

    let badge = document.getElementById("cart-count");
    if (badge) badge.innerText = count;
  }

  updateBadge();

});