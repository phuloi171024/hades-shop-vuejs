<template>
  <div class="container my-5" style="max-width: 420px">

    <!-- Logo -->
    <div class="text-center mb-4">
      <img src="/img/nikelogo.png" height="35" class="me-3">
      <img src="/img/jumpoman.png" height="35">
    </div>

    <h3 class="fw-bold text-center mb-3">Welcome Back</h3>

    <p class="text-center mb-4">
      Sign in to access your Nike Member profile.
    </p>

    <form @submit.prevent="checkFrom">

      <!-- EMAIL -->
      <label class="form-label fw-semibold">Email address</label>
      <input 
        v-model="user.email"
        type="email"
        class="form-control mb-3"
        placeholder="Email*"
      >

      <!-- PASSWORD -->
      <label class="form-label fw-semibold">Mật khẩu</label>
      <input 
        v-model="user.password"
        type="password"
        class="form-control mb-3"
        placeholder="Password*"
      >

      <!-- REMEMBER + FORGOT -->
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="exampleCheck1">
          <label class="form-check-label" for="exampleCheck1">Remember me</label>
        </div>
        <a href="#" class="small">Forgot password?</a>
      </div>

      <!-- BUTTON -->
      <button class="btn btn-dark w-100 py-2 rounded-pill fw-semibold">
        Đăng nhập
      </button>

      <!-- REGISTER LINK -->
     <p class="text-center mt-4">
  Chưa có tài khoản?
  <RouterLink to="/joinin">Đăng ký ngay</RouterLink>
</p>

    </form>

    <!-- SUCCESS MESSAGE -->
    <h4 v-show="check" class="text-success mt-4 text-center">
      Đăng nhập thành công với email {{ user.email }}
    </h4>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import axios from 'axios';
const user = reactive({
    email: '',
    password: ''
});
const check = ref(false)
const checkFrom = async () => {
  if (!user.email || !user.password) {
    alert('Vui lòng nhập đầy đủ thông tin')
    return
  }

  try {
    const res = await axios.get('http://localhost:3000/users', {
      params: {
        email: user.email,
        password: user.password
      }
    })

    if (res.data.length > 0) {
      check.value = true
      alert('Đăng nhập thành công ✅')
    } else {
      alert('Sai email hoặc mật khẩu ❌')
    }

  } catch (error) {
    console.error(error)
    alert('Đăng nhập thất bại ❌')
  }
}

</script>
