// ================= LẤY ID TỪ URL =================
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

// ================= LẤY DỮ LIỆU =================
let phones = JSON.parse(localStorage.getItem("phones")) || [];

// Tìm sản phẩm theo ID
let phone = phones.find(p => p.id === id);

// ================= HIỂN THỊ =================
if (phone) {

  // Hình ảnh
  document.getElementById("image").src = phone.image;

  // Tên
  document.getElementById("name").innerText = phone.name;

  // Giá
  document.getElementById("price").innerText =
    phone.price.toLocaleString() + " VNĐ";

  // ===== Render bảng thông số tự động =====
  const table = document.querySelector(".spec-table");
  table.innerHTML = "";

  if (phone.specs) {
    for (let key in phone.specs) {
      table.innerHTML += `
        <tr>
          <th>${key}</th>
          <td>${phone.specs[key]}</td>
        </tr>
      `;
    }
  } else {
    table.innerHTML = `
      <tr>
        <td colspan="2">Chưa có thông số kỹ thuật</td>
      </tr>
    `;
  }

} else {
  document.querySelector(".detail-box").innerHTML =
    "<h2>Không tìm thấy sản phẩm</h2>";
}


// ================= THÊM VÀO GIỎ =================
function addToCart() {

  if (!phone) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(p => p.id === phone.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: phone.id,
      name: phone.name,
      price: phone.price,
      image: phone.image,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("✅ Đã thêm vào giỏ hàng!");
}