<template>
  <div class="container py-5" v-if="detailPro.id">
    <div class="row g-5">

      <!-- THUMBNAIL HÌNH -->
      <div class="col-1 d-flex flex-column gap-3">
        <img v-for="(img, i) in detailPro.images" :key="i" :src="`/img/${img}`" class="thumb-img" :class="{ active: i === activeImage }" @click="activeImage = i"/>
      </div>

      <!-- HÌNH CHÍNH -->
      <div class="col-7 position-relative">
        <img :src="`/img/${currentMainImage}`" class="main-img rounded shadow-sm" />
      </div>

      <!-- THÔNG TIN SẢN PHẨM -->
      <div class="col-4">
        <h2 class="fw-bold">{{ detailPro.name }}</h2>
        <p class="text-muted">{{ getCategoryName(detailPro.idcate) }}</p>
        <h4 class="fw-semibold mt-2">{{ formatPrice(detailPro.price) }}đ</h4>

        <!-- CHỌN MÀU -->
        <div class="mt-4 d-flex gap-2">
          <img
            v-for="(c, i) in detailPro.colors"
            :key="i"
            :src="`/img/${c}`"
            class="color-img"
            :class="{ active: i === colorActive }"
            @click="selectColor(i)"
          />
        </div>

        <!-- CHỌN SIZE -->
        <div class="mt-4 d-flex justify-content-between">
          <span class="fw-semibold">Select Size</span>
          <span class="text-decoration-underline small">Size Guide</span>
        </div>

        <div class="row g-2 mt-2">
  <div class="col-4" v-for="(size, i) in detailPro.sizes" :key="i">
    <button
      class="btn w-100 size-btn" 
      :class="{ disabled: !size.enable, active: selectSize === size.label }"
      :disabled="!size.enable"
      @click="selectSizeFunc(size.label)"
    >
      {{ size.label }}
    </button>
  </div>
</div>

        <!-- NÚT BẤM -->
        <button @click="addToCart" class="btn btn-dark w-100 py-3 mt-4 rounded-pill fw-semibold">
          Add to Bag
        </button>

        <button class="btn btn-outline-dark w-100 py-3 mt-2 rounded-pill">
          ♥ Favourite
        </button>

        <!-- MÔ TẢ -->
        <p class="mt-4 text-muted">{{ detailPro.description }}</p>

        <!-- CHI TIẾT -->
        <ul class="text-muted small">
          <li>Colour Shown: {{ detailPro.details.color }}</li>
          <li>Style: {{ detailPro.details.style }}</li>
          <li>Origin: {{ detailPro.details.origin }}</li>
        </ul>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, inject } from "vue";
import axios from "axios";
import { useRouter, useRoute } from "vue-router";

const cart = inject("cart");

const router = useRouter();
const route = useRoute();

const listPro = ref([]);
const getPro = async () => {
  try {
    const res = await axios.get("http://localhost:3000/products");
    listPro.value = res.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
const selectSizeFunc = (s) => {
  selectSize.value = s;
};

const colorActive = ref(0);
const selectSize = ref("M");

// ⭐ SỬA LỖI Ở ĐÂY: dùng detailPro, sửa existingItem
const addToCart = () => {
  const productToAdd = {
    ...detailPro.value,
    size: selectSize.value,
    quantity: 1,
    colorActive: detailPro.value.colors[colorActive.value],
  };

  const existingItem = cart.value.find(
    (item) =>
      item.id === productToAdd.id &&
      item.size === productToAdd.size &&
      item.colorActive === productToAdd.colorActive
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.value.push(productToAdd);
  }

  router.push("/cart");
};

const detailPro = ref({});
const activeImage = ref(0);

const formatPrice = (v) => {
  return v.toLocaleString("vi-VN");
};

const categories = [
  { idcate: 1, name: "Lifestyle" },
  { idcate: 2, name: "Jordan" },
  { idcate: 3, name: "Running" },
  { idcate: 4, name: "Football" },
  { idcate: 5, name: "Basketball" },
  { idcate: 6, name: "Gym & Training" },
  { idcate: 7, name: "Tennis" },
  { idcate: 8, name: "Skateboarding" },
  { idcate: 9, name: "Golf" },
  { idcate: 10, name: "Athletics" },
  { idcate: 11, name: "Walking" },
];

const getCategoryName = (idcate) => {
  const cate = categories.find((c) => c.idcate === idcate);
  return cate ? cate.name : "Unknown";
};

const selectColor = (index) => {
  colorActive.value = index;

  const colorImg = detailPro.value.colors[index];
  const imgIndex = detailPro.value.images.indexOf(colorImg);
  if (imgIndex !== -1) activeImage.value = imgIndex;
};

const currentMainImage = computed(() => {
  return detailPro.value.images?.[activeImage.value] || "";
});

// ⭐ SỬA LỖI Ở ĐÂY: route.params.id
const getDetail = async () => {
  try {
    const idPro = route.params.id;
    const res = await axios.get(`http://localhost:3000/products/${idPro}`);
    detailPro.value = res.data;
  } catch (error) {
    console.log(error);
  }
};

onMounted(() => {
  getDetail();
});
</script>


<style scoped>
.thumb-img {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
  cursor: pointer;
  border: 2px solid transparent;
}
.thumb-img.active {
  border-color: black;
}

.main-img {
  width: 100%;
  border-radius: 12px;
}

.color-img {
  width: 60px;
  height: 60px;
  border-radius: 6px;
  object-fit: cover;
  cursor: pointer;
  border: 2px solid transparent;
}
.color-img.active {
  border-color: black;
}

.size-btn {
  border: 1px solid #ccc;
  background: white;
  padding: 10px 0;
  border-radius: 8px;
}
.size-btn.disabled {
  opacity: 0.4;
  text-decoration: line-through;
}
.size-btn.active {
  border: 2px solid black;
}

</style>











































