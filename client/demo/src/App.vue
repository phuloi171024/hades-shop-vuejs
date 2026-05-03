<script setup>
import { RouterLink, RouterView } from 'vue-router'
// import HelloWorld from './components/HelloWorld.vue'

import { ref } from 'vue'
import searchIcon from '@/assets/icons/search.svg'

import { provide } from "vue";
const cart= ref([]);//giỏ hàng chung
// ĐƯA CART RA CHO CÁC CÔM BÔ NỜN DÙNG
provide("cart", cart)

const query = ref('')

// Hàm xử lý khi nhấn Enter
const onSubmit = () => {
  console.log('Search:', query.value)
  // Xử lý tìm kiếm ở đây
}

</script>



<template>
  <!-- <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/product">Product</RouterLink>
      </nav>
    </div>
  </header> -->
 
<!-- Top Bar -->
<div class="top-bar d-flex justify-content-end align-items-center px-4 py-2 bg-light border-bottom">
  <!-- Bên trái: Logo -->
  <div class="d-flex align-items-center gap-3 me-auto">
    <img src="/img/jumpoman.png" alt="Nike logo" height="25">
  </div>

  <!-- Bên phải: Menu -->
  <div class="d-flex align-items-center gap-3 small">
    <a href="#" class="fw-semibold text-dark text-decoration-none">Find a Store</a>
    <span class="text-muted">|</span>
    <a href="#" class="text-dark text-decoration-none">Help</a>
    <span class="text-muted">|</span>
    <RouterLink to="/joinin" class="nav-link p-0">Join Us</RouterLink>
    <span class="text-muted">|</span>
    <RouterLink to="/login" class="nav-link p-0">Login</RouterLink>
  </div>
</div>

<!-- Navbar chính -->
<nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
  <div class="container-fluid px-4">
    <RouterLink to="/" class="navbar-brand">
      <img src="/img/nikelogo.png" alt="Nike logo" height="50"/>
    </RouterLink>

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarContent">
      <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
        <li class="nav-item"><RouterLink to="/" class="nav-link">New & Featured</RouterLink></li>
        <li class="nav-item"><RouterLink to="/product" class="nav-link">Product</RouterLink></li>
        <li class="nav-item"><RouterLink to="/statistical" class="nav-link">Statistical</RouterLink></li>
        <li class="nav-item"><RouterLink to="/detail" class="nav-link">Detail</RouterLink></li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Dropdown</a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">Action</a></li>
            <li><a class="dropdown-item" href="#">Another action</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
        <!-- <li class="nav-item"><RouterLink to="/admin" class="nav-link">Admin</RouterLink></li> -->
        <!-- <li class="nav-item"><RouterLink to="/add" class="nav-link">Thêm sản phẩm</RouterLink></li> -->
      </ul>

      <!-- Search -->
      <form class="position-relative d-flex align-items-center" @submit.prevent="onSubmit">
        <input v-model="query" type="search" class="form-control rounded-pill ps-5" placeholder="Search" style="width: 200px;">
        <img :src="searchIcon" alt="search" class="position-absolute" style="top:50%; left:15px; transform:translateY(-50%); width:16px; height:16px;">
      </form>
      <form class="d-flex align-items-center position-relative me-3" @submit.prevent="onSubmit">
 

  <!-- Icons yêu thích & giỏ hàng giống Nike -->
 <RouterLink to="/admin"><i class="bi bi-heart ms-3 fs-5 text-dark" role="button"></i></RouterLink>
<RouterLink to="/cart" class="text-dark ms-3 fs-5" role="button"> <i class="bi bi-cart"></i></RouterLink></form>

    </div>
  </div>
</nav>



  <RouterView />
  <footer class="mt-5 pt-5 border-top mb-4">
  <div class="container">

    <div class="row">

      
      <div class="col-md-4 mb-4">
        <h6 class="fw-bold mb-3">Tài nguyên</h6>
        <ul class="list-unstyled">
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Tìm Cửa Hàng</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Trở thành thành viên</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Trình tìm giày chạy bộ</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Huấn luyện Nike</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Gửi phản hồi cho chúng tôi</a></li>
        </ul>
      </div>

      <!-- Trợ Giúp -->
      <div class="col-md-4 mb-4">
        <h6 class="fw-bold mb-3">Trợ Giúp</h6>
        <ul class="list-unstyled">
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Nhận trợ giúp</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Trạng thái đơn hàng</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Giao hàng</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Trả hàng</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Phương thức thanh toán</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Liên hệ chúng tôi</a></li>
        </ul>
      </div>

      <!-- Công Ty -->
      <div class="col-md-4 mb-4">
        <h6 class="fw-bold mb-3">Công Ty</h6>
        <ul class="list-unstyled">
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Giới Thiệu</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Tin Tức</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Nghề nghiệp</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Nhà đầu tư</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Bền vững</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Tác động</a></li>
          <li><a href="#" class="text-decoration-none text-secondary d-block mb-2">Báo cáo mối quan tâm</a></li>
        </ul>
      </div>

    </div>


    <!-- Dòng dưới cùng -->
    <div class="d-flex justify-content-between align-items-center mt-4 flex-wrap">

      <p class="text-secondary mb-0">© 2025 Phuloi, Mọi quyền được bảo lưu</p>

      <div class="d-flex gap-3 flex-wrap mt-2 mt-md-0">
        <a href="#" class="text-decoration-none text-secondary small">Hướng Dẫn</a>
        <a href="#" class="text-decoration-none text-secondary small">Điều Khoản Bán Hàng</a>
        <a href="#" class="text-decoration-none text-secondary small">Điều Khoản Sử Dụng</a>
        <a href="#" class="text-decoration-none text-secondary small">Chính Sách Bảo Mật Nike</a>
        <a href="#" class="text-decoration-none text-secondary small">Cài Đặt Bảo Mật</a>
      </div>

      <!-- Language -->
      <div class="d-flex align-items-center">
        <i class="bi bi-globe2 me-1"></i>
        <span class="text-secondary small">Vietnam</span>
      </div>

    </div>

  </div>
</footer>
</template>



<style scoped>
/* ================= Top Bar ================= */
.top-bar {
  font-size: 0.85rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e5e5e5;
}

.top-bar a {
  color: #212529;
  text-decoration: none;
}

.top-bar a:hover {
  text-decoration: underline;
}

/* ================= Navbar ================= */
.navbar {
  border-bottom: 1px solid #e5e5e5;
  background-color: #fff;
}

.navbar-nav .nav-link {
  font-weight: 500;
  color: #111;
  padding: 0.5rem 1rem;
  transition: color 0.2s;
}

.navbar-nav .nav-link:hover {
  color: #000;
}

/* Dropdown hover */
.navbar-nav .dropdown-menu a.dropdown-item:hover {
  background-color: #f1f1f1;
}

/* Search input */
form input[type="search"] {
  width: 200px;
  border-radius: 50px;
  padding-left: 2rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

form input[type="search"]:focus {
  box-shadow: none;
  border-color: #999;
}

/* Icon trong input */
form img {
  width: 16px;
  height: 16px;
}

/* ================= Footer ================= */
footer {
  font-size: 0.85rem;
  color: #6c757d;
  padding-top: 3rem;
}

footer a {
  color: #6c757d;
  text-decoration: none;
}

footer a:hover {
  text-decoration: underline;
}

/* Responsive adjustments */
@media (max-width: 767.98px) {
  form input[type="search"] {
    width: 120px;
  }
  .top-bar {
    font-size: 0.75rem;
  }
  footer {
    font-size: 0.75rem;
  }
}
</style>

