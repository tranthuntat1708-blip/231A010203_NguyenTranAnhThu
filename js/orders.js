let orders = JSON.parse(localStorage.getItem("orderHistory")) || [];
let list = document.getElementById("order-list");

renderOrders();

function renderOrders(){

  if(!list) return;

  if (orders.length === 0) {
    list.innerHTML = "<p>Chưa có đơn hàng nào.</p>";
    return;
  }

  list.innerHTML = orders.map(order => {

    let total = Number(order.total) || 0;

    return `
      <div class="admin-card">

        <h3>Mã đơn: ${order.id}</h3>
        <p>Ngày đặt: ${order.date}</p>

        <p class="status ${getStatusClass(order.status)}">
          Trạng thái: ${order.status}
        </p>

        ${renderProgress(order.status)}

        <div class="order-items">
          ${order.items.map(item => {

            let price = Number(item.price) || 0;
            let qty = Number(item.quantity) || 1;

            return `
              <p>
                ${item.name || "Sản phẩm"} 
                x${qty} 
                - ${(price * qty).toLocaleString()} VNĐ
              </p>
            `;
          }).join("")}
        </div>

        <hr>

        <h3>Tổng tiền: ${total.toLocaleString()} VNĐ</h3>

        ${
          order.status === "Chờ xác nhận"
          ? `<button onclick="cancelOrder('${order.id}')">Hủy đơn</button>`
          : ""
        }

      </div>
    `;

  }).join("");
}

function getStatusClass(status){
  if(status==="Chờ xác nhận") return "waiting";
  if(status==="Đã xác nhận") return "confirmed";
  if(status==="Đang giao") return "shipping";
  if(status==="Hoàn thành") return "done";
  if(status==="Đã hủy") return "cancel";
  return "";
}

function renderProgress(status) {

  const steps = ["Chờ xác nhận","Đã xác nhận","Đang giao","Hoàn thành"];
  let currentIndex = steps.indexOf(status);

  return `
    <div class="order-progress">
      ${steps.map((step,i)=>`
        <div class="step ${i<=currentIndex?"active":""}">
          <div class="step-circle">${i+1}</div>
          <small>${step}</small>
        </div>
      `).join("")}
    </div>
  `;
}

function cancelOrder(id){

  let orders = JSON.parse(localStorage.getItem("orderHistory")) || [];
  let order = orders.find(o=>o.id===id);

  if(!order) return;

  if(order.status==="Chờ xác nhận"){
    order.status="Đã hủy";
    localStorage.setItem("orderHistory",JSON.stringify(orders));
    renderOrders();
  } else {
    alert("Không thể hủy đơn này!");
  }
}