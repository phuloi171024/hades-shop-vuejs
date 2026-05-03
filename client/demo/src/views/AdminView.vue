<template>
  <div class="container py-4">

    <!-- TOP BAR -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="fw-bold">Products</h3>

     <button class="btn btn-dark text-white d-flex align-items-center gap-2">
  <RouterLink to="/addpro" class="text-decoration-none text-white">
    <i class="bi bi-plus-circle"></i> Add new product
  </RouterLink>
</button>
<button class="btn btn-dark text-white d-flex align-items-center gap-2" > 
 
      <!-- Nút sang trang Category -->
      <router-link to="/admin/categories" class="text-decoration-none text-white"  ><i class="bi bi-plus-circle"></i>   Quản lý Danh mục
  
      </router-link>
    </button>
  </div>
    


    <!-- TABLE PRODUCT -->
    <div class="table-responsive shadow-sm rounded bg-white p-3">
      <table class="table align-middle">
        <thead class="table-light">
          <tr>
            <th>ID #</th>
            <th>Image</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Category</th>
            <th>Status</th>
            <th class="text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="item in listPro" :key="item.id">

            <td>#{{ item.id }}</td>

            <!-- Image -->
            <td>
              <img 
                v-if="item.images && item.images.length > 0"
                :src="`/img/${item.images[0]}`"
                class="rounded"
                width="45"
                height="45"
                style="object-fit: cover;"
              >
            </td>

            <!-- Name -->
            <td class="fw-semibold">{{ item.name }}</td>

            <!-- Description -->
            <td class="text-muted small">{{ item.description }}</td>

            <!-- Price -->
            <td class="fw-bold">{{ formatPrice(item.price) }}đ</td>

            <!-- Category -->
            <td>
              <span class="badge bg-secondary">
                {{ getCategoryName(item.idcate) }}
              </span>
            </td>

            <!-- Status -->
            <td>
              <span class="badge" :class="item.enable ? 'bg-success' : 'bg-danger'">
                {{ item.enable ? 'Available' : 'Unavailable' }}
              </span>
            </td>

            <!-- Actions -->
            <td class="text-center">
              <RouterLink :to="`/editpro/${item.id}`" class="text-decoration-none">
                <button class="btn btn-outline-warning btn-sm me-2 d-flex align-items-center gap-1">
                  <i class="bi bi-pencil-fill"></i> Sửa
                </button>
              </RouterLink>

              <button 
                class="btn btn-outline-danger btn-sm d-flex align-items-center gap-1"
                @click="deletePro(item.id)"
              >
                <i class="bi bi-trash-fill"></i> Xóa
              </button>
            </td>

          </tr>
        </tbody>
      </table>
    </div>

    <!-- FORM ADD -->
    <form 
      v-show="checkFrom" 
      class="mt-5 p-4 border rounded shadow-sm bg-white" 
      @submit.prevent="addPro" 
      style="max-width:600px; margin:auto;"
    >
      <h4 class="fw-bold mb-4 text-center">Add New Product</h4>

      <div class="mb-3">
        <label class="form-label fw-semibold">Danh Mục</label>
        <select v-model="proNew.idCate" class="form-select rounded-pill py-2">
          <option v-for="item in listCate" :key="item.idCate" :value="item.idCate">
            {{ item.idCate }}
          </option>
        </select>
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold">Tên sản phẩm</label>
        <input v-model="proNew.name" class="form-control rounded-pill py-2" placeholder="Nhập tên sản phẩm">
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold">Giá</label>
        <input v-model="proNew.price" type="number" class="form-control rounded-pill py-2" placeholder="Nhập giá sản phẩm">
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold">Số lượng</label>
        <input v-model="proNew.quantity" type="number" class="form-control rounded-pill py-2" placeholder="Nhập số lượng">
      </div>

      <button type="submit" class="btn btn-dark w-100 py-2 fw-bold mt-3">Submit</button>
    </form>

  </div>
</template>
<script setup>
import { RouterLink } from 'vue-router';
import { reactive, ref, onMounted } from 'vue';
import axios from 'axios';

const listPro = ref([]);

const getPros = async () => {
  try {
    const res = await axios.get('http://localhost:3000/products');
    listPro.value = res.data;
  } catch (error) {
    console.log(error);
  }
};

onMounted(() => {
  getCates();
  getPros();
});

// FORM ADD
const checkFrom = ref(false);

const listCate = ref([]);

const getCates = async () => {
  try {
    const res = await axios.get('http://localhost:3000/categories');
    listCate.value = res.data;
  } catch (error) {
    console.log(error);
  }
};

const proNew = reactive({
  id: '',
  name: '',
  price: '',
  status: true,
  image: '',
  quantity: '',
  idCate: '',
});

const addPro = () => {
  const newId = Math.max(...listPro.value.map(item => item.id)) + 1;

  const newPro = {
    id: newId,
    name: proNew.name,
    price: Number(proNew.price),
    enable: true,
    images: [],
    quantity: Number(proNew.quantity),
    idcate: proNew.idCate
  };

  listPro.value.push(newPro);
};

// DELETE
const deletePro = async (idPro) => {
  try {
    const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này không?");
    if (!confirmDelete) return;

    await axios.delete(`http://localhost:3000/products/${idPro}`);

    await getPros();
    alert("Xóa thành công!");
  } catch (error) {
    console.log("Lỗi khi xóa:", error);
    alert("Xóa thất bại!");
  }
};

const categories = ref([]);

const getCategories = async () => {
  const res = await axios.get("http://localhost:3000/categories");
  categories.value = res.data;
};

onMounted(() => {
  getCategories();
});

const getCategoryName = (idcate) => {
  const cate = categories.value.find(c => c.idcate == idcate);
  return cate ? cate.name : "N/A";
};

const formatPrice = (v) => {
  return v.toLocaleString("vi-VN");
};
</script>
