<script setup>
import { ref } from 'vue';
import axios from 'axios';
const joinIn =ref({
    email: '',
    code: '',
    firstName: '',
    lastName: '',
    password: '',
    day: '',
    month: '',
    year: '',
    agreePrivacy: false
});
const register = async () => {
  
    if(!joinIn.value.agreePrivacy){// Kiểm tra nếu người dùng chưa đồng ý
      alert("Vui lòng đồng ý với Chính sách bảo mật và Điều khoản sử dụng");
      return;
    }
    try {
      const res = await axios.post('http://localhost:3000/users',{
        email: joinIn.value.email,
        code: joinIn.value.code,
        firstName: joinIn.value.firstName,
        lastName: joinIn.value.lastName,
        password: joinIn.value.password,
        birthDate: `${joinIn.value.day}/${joinIn.value.month}/${joinIn.value.year}`
      })
      alert('Đăng ký thành công!');
      console.log(res.data)
    }
    catch (error) {
      console.error('Đăng ký thất bại');
    }
    }

</script>

<template>
  <div class="container my-5" style="max-width: 420px">

    <!-- Logo -->
    <div class="text-center mb-4">
      <img src="/img/nikelogo.png" height="35" class="me-3">
      <img src="/img/jumpoman.png" height="35">
    </div>

    <h3 class="fw-bold mb-3">Bây giờ hãy trở thành thành viên của Nai Ke.</h3>

   <label class="form-label fw-semibold">Email</label>
<input 
  type="email"
  v-model="joinIn.email"
  class="form-control mb-3"
  placeholder="Email*">

    <!-- CODE -->
    <label class="form-label fw-semibold">Mã*</label>
    <div class="d-flex align-items-center border rounded px-2 mb-3">
      <input v-model="joinIn.code" type="text" class="form-control border-0 shadow-none" placeholder="Code">
      <button class="btn btn-link p-0 text-decoration-none">⟳</button>
    </div>

    <!-- NAME -->
    <div class="row mb-3">
      <div class="col">
        <label class="form-label fw-semibold">Tên*</label>
        <input v-model="joinIn.firstName" type="text" class="form-control">
      </div>
      <div class="col">
        <label class="form-label fw-semibold">Họ*</label>
        <input v-model="joinIn.lastName" type="text" class="form-control">
      </div>
    </div>

    <!-- PASSWORD -->
    <label class="form-label fw-semibold">Mật khẩu*</label>
    <input v-model="joinIn.password" type="password" class="form-control mb-1">

    <div class="small text-muted mb-3 text-danger">
      ✕ Tối thiểu 8 ký tự <br>
      ✕ Chữ hoa, chữ thường và một số
    </div>

    <!-- DATE -->
    <label class="form-label fw-semibold">Ngày sinh</label>
    <div class="row mb-4">
      <div class="col-4">
        <input v-model="joinIn.day" type="number" min="1" max="31" placeholder="Day*" class="form-control">
      </div>
      <div class="col-4">
        <input v-model="joinIn.month" type="number" min="1" max="12" placeholder="Month*" class="form-control">
      </div>
      <div class="col-4">
        <input v-model="joinIn.year" type="number" placeholder="Year*" class="form-control">
      </div>
    </div>

    <!-- CHECKBOX -->
    <div class="form-check mb-3">
      <input class="form-check-input" type="checkbox">
      <label class="form-check-label">
        Đăng ký email để nhận thông tin cập nhật từ Nai Ke về sản phẩm, ưu đãi và lợi ích.
      </label>
    </div>

    <div class="form-check mb-4">
      <input class="form-check-input" type="checkbox" v-model="joinIn.agreePrivacy">
      <label class="form-check-label">
        Tôi đồng ý với <a href="#">Chính sách bảo mật</a> và <a href="#">Điều khoản sử dụng</a> của Nai Ke.
      </label>
    </div>

<button 
  class="btn btn-dark w-100 py-2 rounded-pill fw-semibold"
  @click="register"
>
  Tạo tài khoản
</button>

  </div>
</template>

<style scoped>
input::placeholder {
  font-size: 14px;
}
</style>
