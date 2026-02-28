let cart = JSON.parse(localStorage.getItem("cart")) || [];
let list = document.getElementById("cart-list");

function renderCart() {

  if (!list) return;

  let subtotal = 0;

  list.innerHTML = cart.map((p, i) => {

    let price = Number(p.price) || 0;
    let quantity = Number(p.quantity) || 1;

    // mặc định tick nếu chưa có thuộc tính checked
    if (p.checked === undefined) p.checked = true;

    if (p.checked) {
      subtotal += price * quantity;
    }

    return `
      <div class="cart-item">

        <input type="checkbox" 
          ${p.checked ? "checked" : ""} 
          onchange="toggleCheck(${i})">

        <img src="${p.image}" width="80">

        <div class="cart-info">
          <h4>${p.name}</h4>
          <p>${price.toLocaleString()} VNĐ</p>
        </div>

        <div class="qty-box">
          <button onclick="changeQty(${i}, -1)">-</button>
          <span>${quantity}</span>
          <button onclick="changeQty(${i}, 1)">+</button>
        </div>

        <div class="item-total">
          ${(price * quantity).toLocaleString()} VNĐ
        </div>

        <button onclick="removeItem(${i})">X</button>

      </div>
    `;
  }).join("");

  let shipping = subtotal > 20000000 ? 0 : (subtotal > 0 ? 30000 : 0);
  let final = subtotal + shipping;

  let summary = document.getElementById("summary");

  if (summary) {
    summary.innerHTML = `
      <p>Tạm tính: ${subtotal.toLocaleString()} VNĐ</p>
      <p>Phí vận chuyển: ${shipping.toLocaleString()} VNĐ</p>
      <h3>Tổng thanh toán: ${final.toLocaleString()} VNĐ</h3>
    `;
  }

  updateBadge();
}

function changeQty(i, amount) {
  cart[i].quantity = (Number(cart[i].quantity) || 1) + amount;

  if (cart[i].quantity <= 0) {
    cart.splice(i, 1);
  }

  saveCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  saveCart();
}

function toggleCheck(i) {
  cart[i].checked = !cart[i].checked;
  saveCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function checkout() {

  let orders = JSON.parse(localStorage.getItem("orderHistory")) || [];

  let selectedItems = cart.filter(p => p.checked);

  if (selectedItems.length === 0) {
    alert("Vui lòng chọn sản phẩm để thanh toán!");
    return;
  }

  let subtotal = selectedItems.reduce((sum, p) => {
    return sum + (Number(p.price) * Number(p.quantity));
  }, 0);

  let shipping = subtotal > 20000000 ? 0 : 30000;
  let total = subtotal + shipping;

  let newOrder = {
    id: "DH" + Date.now(),
    date: new Date().toLocaleString(),
    items: selectedItems,
    subtotal,
    shipping,
    total,
    status: "Chờ xác nhận"
  };

  orders.push(newOrder);
  localStorage.setItem("orderHistory", JSON.stringify(orders));

  // Xóa sản phẩm đã thanh toán
  cart = cart.filter(p => !p.checked);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Đặt hàng thành công!");

  renderCart();
}

renderCart();