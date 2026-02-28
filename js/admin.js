<body>

if(localStorage.getItem("isAdmin") !== "true"){
  location.href = "login.html";
}

<div class="dashboard">
  
  <div class="sidebar">
    <h2>Admin</h2>
    <a href="index.html">Trang chủ</a>
    <a href="cart.html">Giỏ hàng</a>
	<a href="orders.html">Quản lý đơn hàng</a>
	<a href="admin-orders.html">Quản lý đơn hàng</a>
  </div>

  <div class="main">
    
    <div class="admin-card">
      <h3>Thêm sản phẩm</h3>
      <input id="name" placeholder="Tên điện thoại">
      <input id="price" placeholder="Giá">
      <button onclick="add()">Thêm</button>
    </div>

    <div class="admin-card">
      <h3>Danh sách sản phẩm</h3>
      <ul id="admin-list"></ul>
    </div>

  </div>
</div>

<script src="js/admin.js"></script>
</body>