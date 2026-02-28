<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Admin - Quản lý đơn hàng</title>
  <link rel="stylesheet" href="css/style.css">
</head>

<body>

<div class="admin-layout">

  <!-- SIDEBAR -->
  <aside class="sidebar">
    <h2 class="logo">ADMIN</h2>

    <ul class="menu">
      <li><a href="admin.html">📊 Dashboard</a></li>
      <li class="active"><a href="admin-orders.html">📦 Đơn hàng</a></li>
      <li><a href="admin-products.html">📱 Sản phẩm</a></li>
      <li><a href="index.html">🏠 Trang chủ</a></li>
      <li><a href="login.html" onclick="logout()">🚪 Đăng xuất</a></li>
    </ul>
  </aside>

  <!-- CONTENT -->
  <main class="main-content">

    <header class="admin-header">
      <h1>Quản lý đơn hàng</h1>
    </header>

    <div class="content-box">

      <!-- Filter -->
      <div class="admin-card filter-box">
        <input 
          type="text" 
          id="searchOrder" 
          placeholder="🔍 Tìm theo mã đơn..."
          oninput="applyFilter()"
        >

        <select id="filterStatus" onchange="applyFilter()">
          <option value="all">Tất cả trạng thái</option>
          <option value="Chờ xác nhận">Chờ xác nhận</option>
          <option value="Đã xác nhận">Đã xác nhận</option>
          <option value="Đang giao">Đang giao</option>
          <option value="Hoàn thành">Hoàn thành</option>
          <option value="Đã hủy">Đã hủy</option>
        </select>
      </div>

      <!-- Stats -->
      <div id="stats"></div>

      <!-- Order List -->
      <div id="admin-order-list"></div>

    </div>

  </main>

</div>
<script src="js/admin-orders.js" defer></script>

<script>
function logout(){
  sessionStorage.removeItem("adminLogin");
  window.location.href = "login.html";
}
</script> 

</body>
</html>