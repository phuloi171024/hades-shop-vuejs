<template>
  <div class="container py-4">
    <h3 class="fw-bold mb-3">Overview</h3>

    <!-- ===== TOP CARDS ===== -->
    <div class="row g-3">
      <div
        class="col-md-4"
        v-for="card in statCards"
        :key="card.title"
      >
        <div class="card shadow-sm">
          <div class="card-body">

            <div class="d-flex justify-content-between">
              <span class="fw-semibold">{{ card.icon }} {{ card.title }}</span>
              <span class="fw-bold">{{ card.value }}</span>
            </div>

            <canvas
              :id="card.chartId"
              class="chart-box mt-3 w-100"
            ></canvas>

          </div>
        </div>
      </div>
    </div>

    <!-- ===== RECENT PRODUCTS ===== -->
    <div class="row mt-4 g-3">

      <!-- Recent -->
      <div class="col-md-6">
        <div class="card shadow-sm h-100">
          <div class="card-header bg-white fw-semibold">
            📅 Recent Products
          </div>

          <ul class="list-group list-group-flush">
            <li
              class="list-group-item d-flex justify-content-between"
              v-for="item in products"
              :key="item.id"
            >
              <div>
                <div class="fw-bold">#{{ item.id }} - {{ item.name }}</div>
                <small class="text-muted">Quantity: {{ item.quantity }}</small>
              </div>

              <div class="text-end fw-bold">
                {{ formatPrice(item.price) }}
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Trending -->
      <div class="col-md-6">
        <div class="card shadow-sm h-100">
          <div class="card-header bg-white fw-semibold">
            🔥 Sản Phẩm Thịnh Hành
          </div>

          <div class="card-body">
            <div
              class="d-flex align-items-center mb-3"
              v-for="prod in trendingProducts"
              :key="prod.id"
            >
              <img
                :src="`/img/${prod.images?.[0]}`"
                class="rounded me-3"
                style="width: 60px; height: 60px; object-fit: cover;"
              >
              <div>
                <div class="fw-bold">{{ prod.name }}</div>
                <small class="text-muted">
                  {{ formatPrice(prod.price) }} • {{ prod.quantity }} in stock
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

  </div>
</template>


<script setup>
import { ref, onMounted, computed } from "vue";
import axios from "axios";
import Chart from "chart.js/auto";

const products = ref([]);

const listPro = async () => {
  const res = await axios.get("http://localhost:3000/products");
  products.value = res.data;
};

// Format giá tiền
const formatPrice = (value) => {
  return value.toLocaleString("vi-VN") + "₫";
};

// ====== TÍNH TOÁN THEO DB.JSON ======

// Tổng doanh thu = price * quantity
const totalRevenue = computed(() =>
  products.value.reduce((sum, p) => sum + p.price * p.quantity, 0)
);

// Tổng số sản phẩm
const totalProducts = computed(() => products.value.length);

// Tổng tồn kho
const totalStock = computed(() =>
  products.value.reduce((sum, p) => sum + p.quantity, 0)
);

// Sản phẩm hot = sort theo quantity giảm dần
const trendingProducts = computed(() =>
  [...products.value]
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5)
);

// Cards chạy động theo API
const statCards = ref([
  { icon: "💲", title: "Total Revenue", value: "0", chartId: "chart1" },
  { icon: "📦", title: "Total Products", value: "0", chartId: "chart2" },
  { icon: "📊", title: "Total Stock", value: "0", chartId: "chart3" },
]);

onMounted(async () => {
  await listPro();

  // Gán dữ liệu vào Overview Cards
  statCards.value[0].value = formatPrice(totalRevenue.value);
  statCards.value[1].value = totalProducts.value;
  statCards.value[2].value = totalStock.value;

  // Vẽ biểu đồ
  statCards.value.forEach((card) => {
    const ctx = document.getElementById(card.chartId);
    if (!ctx) return;

    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: card.title,
            data: Array(7).fill().map(() => Math.random() * 50),
            borderWidth: 2,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
  });
});
</script>




<style>
/* FIX lỗi canvas bị kéo dài */
.chart-box {
  height: 150px !important;
}
</style>
