<template>
  <div class="container py-4" v-if="loaded">

    <h3 class="fw-bold mb-4 text-center">Cập nhật sản phẩm</h3>

    <form @submit.prevent="updatePro" class="p-4 border rounded shadow bg-white"
          style="max-width: 600px; margin: auto;">

      <!-- CATEGORY -->
      <div class="mb-3">
        <label class="form-label fw-semibold">Danh Mục</label>
        <select v-model.number="proUpdate.idcate" class="form-select rounded-pill py-2">
          <option v-for="item in categories" :key="item.idcate" :value="item.idcate">
            {{ item.name }}
          </option>
        </select>
      </div>

      <!-- NAME -->
      <div class="mb-3">
        <label class="form-label fw-semibold">Tên sản phẩm</label>
        <input v-model="proUpdate.name" class="form-control rounded-pill py-2">
      </div>

      <!-- PRICE -->
      <div class="mb-3">
        <label class="form-label fw-semibold">Giá</label>
        <input v-model.number="proUpdate.price" type="number" class="form-control rounded-pill py-2">
      </div>

      <!-- QUANTITY -->
      <div class="mb-3">
        <label class="form-label fw-semibold">Số lượng</label>
        <input v-model.number="proUpdate.quantity" type="number" class="form-control rounded-pill py-2">
      </div>

      <!-- STATUS -->
      <div class="mb-3">
        <label class="form-label fw-semibold">Trạng thái</label>
        <select v-model="proUpdate.enable" class="form-select rounded-pill py-2">
          <option :value="true">Available</option>
          <option :value="false">Unavailable</option>
        </select>
      </div>

      <!-- IMAGES -->
      <div class="mb-3">
        <label class="form-label fw-semibold">Hình ảnh (mảng)</label>

        <div v-for="(img, i) in proUpdate.images" :key="i" class="d-flex gap-2 mb-2">
          <input v-model="proUpdate.images[i]" class="form-control" placeholder="giay1.png">
        </div>

        <div class="mt-2 d-flex gap-2">
          <button type="button" class="btn btn-sm btn-outline-primary" @click="addImage">Thêm ảnh</button>
          <button type="button" class="btn btn-sm btn-outline-danger"
                  @click="removeLastImage"
                  :disabled="proUpdate.images.length === 0">Xóa ảnh cuối</button>
        </div>
      </div>

      <!-- SAVE -->
      <button class="btn btn-dark w-100 py-2 fw-bold">Lưu thay đổi</button>
    </form>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import axios from "axios";
import { useRoute, useRouter } from "vue-router";

// router
const route = useRoute();
const router = useRouter();

const loaded = ref(false);
const categories = ref([]);

// PRODUCT đang sửa
const proUpdate = reactive({
  id: "",
  name: "",
  price: 0,
  enable: true,
  images: [],
  quantity: 0,
  idcate: null,
});

// Lưu bản gốc để so sánh
const proOld = ref(null);

// Compare arrays
const isSameImages = (oldArr, newArr) => {
  return JSON.stringify(oldArr) === JSON.stringify(newArr);
};

// LOAD DATA
onMounted(async () => {
  try {
    const id = route.params.id;

    const [resPro, resCate] = await Promise.all([
      axios.get(`http://localhost:3000/products/${id}`),
      axios.get(`http://localhost:3000/categories`)
    ]);

    categories.value = resCate.data;

    Object.assign(proUpdate, resPro.data);

    // copy sâu (deep clone) để so sánh
    proOld.value = JSON.parse(JSON.stringify(resPro.data));

    loaded.value = true;
  } catch (err) {
    console.log("Load error:", err);
    router.push("/admin");
  }
});

// ADD / REMOVE IMAGE
const addImage = () => proUpdate.images.push("");
const removeLastImage = () => proUpdate.images.pop();

// UPDATE PRODUCT
const updatePro = async () => {
  try {
    let finalImages = [];

    // Nếu user không sửa ảnh → giữ ảnh cũ
    if (isSameImages(proOld.value.images, proUpdate.images)) {
      finalImages = proOld.value.images;
    } else {
      finalImages = proUpdate.images;
    }

    const payload = {
      name: proUpdate.name,
      price: Number(proUpdate.price),
      quantity: Number(proUpdate.quantity),
      images: finalImages,
      idcate: Number(proUpdate.idcate),
      enable: Boolean(proUpdate.enable),
    };

    await axios.put(`http://localhost:3000/products/${proUpdate.id}`, payload);

    alert("Cập nhật thành công!");
    router.push("/admin");

  } catch (error) {
    console.log(error);
    alert("Cập nhật thất bại!");
  }
};
</script>

<style scoped>
</style>
