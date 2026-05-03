<template>
  <div class="container">
    <form @submit.prevent="addPro">
      <h2 class="text-center mt-5">Thêm sản phẩm</h2>

      <!-- Danh mục -->
      <div class="mb-3">
        <label class="form-label">Danh mục</label>
        <select v-model="newPro.idCate" class="form-select">
          <option disabled value="">-- Chọn danh mục --</option>
          <option v-for="item in listCate" :key="item.idcate" :value="item.idcate">
            {{ item.name }}
          </option>
        </select>
      </div>

      <!-- Tên sản phẩm -->
      <div class="mb-3">
        <label class="form-label">Tên sản phẩm</label>
        <input v-model="newPro.name" type="text" class="form-control">
      </div>

      <!-- Giá -->
      <div class="mb-3">
        <label class="form-label">Giá (VNĐ)</label>
        <input v-model.number="newPro.price" type="number" class="form-control" placeholder="2000000">
      </div>

      <!-- Giới tính -->
      <div class="mb-3">
        <label class="form-label">Giới tính</label>
        <select v-model="newPro.gender" class="form-select">
          <option value="">-- Chọn gender --</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="unisex">Unisex</option>
        </select>
      </div>

      <!-- Số lượng -->
      <div class="mb-3">
        <label class="form-label">Số lượng</label>
        <input v-model.number="newPro.quantity" type="number" class="form-control" placeholder="80">
      </div>

      <!-- Hình ảnh (3 file) -->
      <div class="mb-3">
        <label class="form-label">Hình ảnh</label>
        <input type="file" class="form-control mb-2" @change="onChangeFile($event, 0)">
        <input type="file" class="form-control mb-2" @change="onChangeFile($event, 1)">
        <input type="file" class="form-control mb-2" @change="onChangeFile($event, 2)">
      </div>

      <!-- Màu sắc (2 file) -->
      <div class="mb-3">
        <label class="form-label">Màu sắc</label>
        <input type="file" class="form-control mb-2" @change="onChangeColor($event, 0)">
        <input type="file" class="form-control mb-2" @change="onChangeColor($event, 1)">
      </div>

      <!-- Sizes -->
      <div class="mb-3">
        <label class="form-label">Sizes</label>
        <div class="d-flex flex-wrap gap-2">
          <div v-for="(size, index) in newPro.sizes" :key="index" class="form-check">
            <input class="form-check-input" type="checkbox" v-model="size.enable">
            <label class="form-check-label">{{ size.label }}</label>
          </div>
        </div>
      </div>

      <!-- Mô tả -->
      <div class="mb-3">
        <label class="form-label">Mô tả</label>
        <textarea v-model="newPro.description" class="form-control" rows="3"></textarea>
      </div>

      <!-- Chi tiết sản phẩm -->
      <div class="mb-3">
        <label class="form-label">Chi tiết style</label>
        <input v-model="newPro.details.style" type="text" class="form-control">
      </div>
      <div class="mb-3">
        <label class="form-label">Xuất xứ</label>
        <input v-model="newPro.details.origin" type="text" class="form-control">
      </div>

      <!-- Trạng thái -->
      <div class="mb-3 form-check">
        <input class="form-check-input" type="checkbox" v-model="newPro.status" id="statusCheck">
        <label class="form-check-label" for="statusCheck">Kích hoạt sản phẩm</label>
      </div>

      <div class="d-grid gap-2 col-6 mx-auto">
        <button class="btn btn-primary" type="submit">Thêm sản phẩm</button>
      </div>
    </form>

    <div class="d-grid gap-2 col-6 mx-auto mt-2">
      <RouterLink to="/admin" class="btn btn-link text-center p-0">
        ← Quay lại Admin
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import axios from 'axios';

const listCate = ref([]);

const newPro = reactive({
  idCate: "",
  name: "",
  price: 0,
  gender: "",
  images: ["default.png", "default.png", "default.png"],   // 3 images
  colors: ["default.png", "default.png"],                // 2 colors
  sizes: [
    { label: "EU 35.5", enable: true },
    { label: "EU 36.5", enable: true },
    { label: "EU 38", enable: true },
    { label: "EU 39", enable: true },
    { label: "EU 40.5", enable: true },
    { label: "EU 42", enable: true }
  ],
  description: "Không có mô tả",
  details: {
    style: "",
    origin: ""
  },
  status: true,
  quantity: 0
});

// Lấy tên file ảnh
const onChangeFile = (event, index) => {
  const file = event.target.files[0];
  if (file) newPro.images[index] = file.name;
};

// Lấy tên file màu
const onChangeColor = (event, index) => {
  const file = event.target.files[0];
  if (file) newPro.colors[index] = file.name;
};

// Thêm sản phẩm
const addPro = async () => {
  try {
    await axios.post("http://localhost:3000/products", {
      id: Date.now().toString(),
      idcate: newPro.idCate,
      name: newPro.name,
      price: Number(newPro.price),
      gender: newPro.gender,
      images: newPro.images,
      colors: newPro.colors,
      sizes: newPro.sizes,
      description: newPro.description,
      details: newPro.details,
      status: newPro.status,
      quantity: Number(newPro.quantity)
    });
    alert("Thêm sản phẩm thành công!");
  } catch (error) {
    console.log(error);
  }
};

// Lấy danh mục
const getCates = async () => {
  try {
    const res = await axios.get("http://localhost:3000/categories");
    listCate.value = res.data;
  } catch (error) {
    console.log(error);
  }
};

onMounted(() => {
  getCates();
});
</script>
