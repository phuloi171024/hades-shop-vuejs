<template>
  <div class="container my-5">

    <!-- BAG TITLE -->
    <h3 class="fw-bold mb-4">Giỏ Hàng</h3>

    <div class="row">

      <!-- LEFT -->
      <div class="col-lg-8">

        <div v-for="(item, index) in cart" :key="index" class="d-flex pb-4 mb-4 border-bottom">

          <!-- IMAGE + ICONS -->
          <div class="text-center">

          <img :src="item.images?.[0] ? `/img/${item.images[0]}`: `/img/${item.image}`" class="rounded-4" style="width:120px; height:120px; object-fit:cover;"/>


            <!-- ICONS BELOW IMAGE -->
            <div class="d-flex justify-content-center mt-2 gap-3">

              <!-- HEART -->
              <i class="bi bi-heart"></i>

              <!-- TRASH: REMOVE ITEM -->
              <i class="bi bi-trash text-danger" style="cursor:pointer" @click="removeItem(item)"></i>

            </div>
          </div>

          <!-- INFO -->
          <div class="ms-4 flex-grow-1">
            
            <p class="text-muted small mb-1">{{ item.category }}</p>

            <h5 class="fw-semibold mb-1">{{ item.name }}</h5>

            <p class="text-muted small mb-1">{{ item.color }}</p>

            <p class="small mb-1">Size {{ item.size }}</p>

            <p class="fw-bold mb-2">{{ formatCurrency(item.price) }}</p>

            <p v-if="item.freeReturn" class="text-success small mb-0">
             Trả hàng miễn phí cho thành viên Nike
            </p>

            <!-- QTY BUTTON LIKE NIKE -->
            <div class="d-flex align-items-center mt-3">

              <!-- DECREASE -->
              <button
                class="btn btn-outline-secondary btn-sm"
                @click="decreaseQty(item)"
                :disabled="item.quantity === 1"
              >
                -
              </button>

              <div class="mx-2">{{ item.quantity }}</div>

              <!-- INCREASE -->
              <button
                class="btn btn-outline-secondary btn-sm"
                @click="increaseQty(item)"
              >
                +
              </button>

            </div>

          </div>

          <!-- PRICE RIGHT -->
          <div class="fw-bold">
            {{ formatCurrency(item.price * item.quantity) }}
          </div>

        </div>

      </div>

      <!-- RIGHT SUMMARY -->
      <div class="col-lg-4">
        <div class="border rounded p-4">

          <h5 class="fw-bold mb-3">Bản tóm tắt</h5>

          <div class="d-flex justify-content-between mb-2">
            <span>Tổng Giá Sản Phẩm</span>
            <span>{{ formatCurrency(subtotal) }}</span>
          </div>

          <div class="d-flex justify-content-between mb-2">
            <span>Phí vận chuyển và xử lý ước tính</span>
            <span class="fw-semibold text-success">Miễn Phí</span>
          </div>

          <hr>

          <div class="d-flex justify-content-between fw-bold mb-3">
            <span>Tổng Cộng</span>
            <span>{{ formatCurrency(total) }}</span>
          </div>

          <button class="btn btn-dark w-100 mb-2">Thanh Toán Khách</button>
          <button class="btn btn-outline-dark w-100">Thanh Toán Thành Viên</button>

        </div>
      </div>

    </div>
  </div>
</template>


<script setup>
import {  computed, inject } from "vue";
const cart = inject("cart");
``

// const cart = ref([
//   {
//     image: "/img/shoe1.png",
//     category: "Women's Shoes",
//     name: "Luka 4 PF 'Hórka'",
//     color: "Flash Crimson/Sunset Pulse/White/Black",
//     size: 44.5,
//     price: 3829000,
//     quantity: 1,
//     freeReturn: true,
//   },
//   {
//     image: "/img/shoe2.png",
//     category: "Women's Shoes",
//     name: "Nike Field General",
//     color: "Cinnamon/Gum Dark Brown/Sail",
//     size: 37.5,
//     price: 3519000,
//     quantity: 1,
//     freeReturn: true,
//   }
// ]);

const subtotal = computed(() => //tạo giá trị tự động khi cart thay đổi
  cart.value.reduce((sum, i) => sum + i.price * i.quantity, 0)//cộng dồn từng sản phẩm
);

const total = computed(() => subtotal.value); // tổng tiền

const formatCurrency = (v) =>// đoi gia trị tiền
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(v);
  
const increaseQty = (item) => {//tăng số lượng
  item.quantity++;
};

const decreaseQty = (item) => {// giảm 
  if (item.quantity > 1) {
    item.quantity--;
  }
};
const removeItem = (item) => {// xóa sản phẩm khỏi giỏ hàng
  cart.value= cart.value.filter(i => i !== item);//tạo item mới không chứa sản phẩm bị xóa
};
</script>
