<script setup>
// import TheWelcome from '../components/TheWelcome.vue'
// import { reactive } from 'vue';
// import { RouterLink } from 'vue-router';
import { ref , reactive, onMounted } from 'vue';
import axios from 'axios';
const list = ref([])
const getProduct = async()=>{
  try{// dùng để bắt lỗi vẫn chạy tiếp khi có lỗi
  const res = await axios.get('http://localhost:3000/products') // await dừng chờ lấy dữ liệu từ API
  console.log(res.data);
  list.value = res.data;//lấy dữ lieuej tuefư API
  }catch(error){
    console.log(error);
  }
}
const listCates = ref([])
const getCates = async()=>{
  try{
    const res = await axios.get('http://localhost:3000/categories')
    listCates.value = res.data
    
    console.log(res.data);
  }catch(error){
    console.log(error);
  }
}
onMounted(()=>{
  getProduct()
  getCates()
})
const getCateName = (idcate)=>{
  const cate = listCates.value.find( c=> c.idcate == idcate)
  return cate ? cate.name : "N/A"
}
const textColor = ref('red')
const listSport = ref([
  {

  name: 'Goft',
  image: 'goft.png',
  status: false,
  },
  {
    name:'BasketBall',
    image: 'ro.png',
    status: true,
  },
   {
    name:'Football',
    image: 'da.png',
    status: true,
  },
   {
    name:'Running',
    image: 'chay.png',
    status: true,
  },
   {
    name:'Tennis',
    image: 'tenis.png',
    status: true,
  },
   {
    name:'Skateboarding',
    image: 'van.png',
    status: true,
  },
 

])
const product = reactive({
  
  name: 'Áo Thun',
  price: 200000,
  status: false,
  image: 'anh3.png',
  quantity: 1,

})
// const listPro= ref([
//   {
//     id: 1,
// name: 'Nike Uplift SC',
// price: '12.000.000 VNĐ',
// status: true,
// image: 'giay1.png',
// quantity: 10,
//   },
//   {
//     id: 2,
// name: 'Nike Air Max',
// price: '1.500.000 VNĐ', 
// status: false,
// image: 'giay11.png',
// quantity: 5,
//   },
//   {
//     id: 3,
// name: 'Nike Revolution 5',
// price: '900.000 VNĐ',
// status: true,
// image: 'giay3.png',
// quantity: 20,
//   },
//   {
//     id: 4,
// name: 'Nike Downshifter 10',
// price: '1.100.000 VNĐ',
// status: true,
// image: 'giay4.png',
// quantity: 15,
//   },
//   {
//     id: 5,
// name: 'Nike Flex Experience RN 9',
// price: '1.300.000 VNĐ',
// status: false,
// image: 'giay5.png',
// quantity: 0,
//   },
//   {
//     id: 6,
// name: 'Nike Air Zoom Pegasus 37',
// price: '1.400.000 VNĐ',
// status: true,
// image: 'giay6.png',
// quantity: 8,
//   },
//   {
//     id: 7,
// name: 'Nike Air Zoom Winflo 7',
// price: '1.250.000 VNĐ',
// status: true,
// image: 'giay7.png',
// quantity: 12,

//   },
//   {
//     id: 8,
//     name: 'Nike Air Zoom Structure 22',
// price: '1.350.000 VNĐ',
// status: true,
// image: 'giay8.png',
// quantity: 7,
//   },
//   {    id: 9,
// name: 'Nike Air Zoom Vomero 14',
// price: '1.400.000 VNĐ',
// status: true,
// image: 'giay9.png',
// quantity: 9,
//   },
//   {    name: 'Nike Air Max Alpha Trainer ',
// price: '1.200.000 VNĐ',
// status: true,
// image: 'giay10.png',
// quantity: 6,
//     id: 10,},
//     {
//       id: 11,
//     name: 'Nike Air Max Alpha Trainer 4 ',  
// price: '1.200.000 VNĐ',
// status: true,
// image: 'giay11.png',
// quantity: 4,
//     },
//     {
//       id: 12,
//     name: 'Nike Air Max Alpha Trainer 5 ',
// price: '1.200.000 VNĐ',
// status: true,
// image: 'giay12.png',
// quantity: 3,
//     },{
//       id: 13,
//     name: 'Nike Air Max Alpha Trainer 6 ',
// price: '1.200.000 VNĐ',
// status: true,
// image: 'giay1.png',
// quantity: 11,
//     }

// ])

//listPro.value[0].name
//ref => toValue(giá trị)
//reactive => Object(giá trị)
function changeColor() {
  textColor.value = textColor.value === 'red' ? 'blue' : 'red'
  product.name = product.name === 'Áo Thun' ? 'Áo Sơ Mi' : 'Áo Thun'

  //trước sự kiện là @
  //trước thuộc tính là :style
}
const formatPrice = (v) => {
  return v.toLocaleString("vi-VN");
};
</script>

<template>
  
  <div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner" style="height: 700px;">
    <div class="carousel-item active">
      <img src="/img/anh1.png" class="object-fit-cover border rounded w-100" alt="...">
    </div>
    <div class="carousel-item">
      <img src="/img/anh2.png" class="object-fit-cover border rounded w-100" alt="...">
    </div>
    <div class="carousel-item">
      <img src="/img/anh3.png" class="object-fit-cover border rounded w-100" alt="...">
    </div>
    <div class="carousel-item">
      <img src="/img/anh4.png" class="object-fit-cover border rounded w-100" alt="...">
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>

  <h4 class=" fw-bold ms-3 mb-3 mt-5">Featured</h4>
 <div class="container-fluid p-0 ">
  <div class="row g-0 ">
    <div class="col-6">
      <div class="ratio ratio-1x1 position-relative  ">

        <img src="/img/fu1.jpeg" class="img-fluid" alt="...">
         <div class="position-absolute bottom-0 start-0 text-black p-2">
    <h5 class="mb-1 fw-bold text-light">How Others Are Wearing It</h5>
    <button type="button" class="btn btn-danger">Shop</button>
  </div>
      </div>
    </div>
    <div class="col-6">
      <div class="ratio ratio-1x1 position-relative ">
        <img src="/img/fu2.jpeg" class="img-fluid" alt="...">
         <div class="position-absolute bottom-0 start-0 text-black p-2">
    <h5 class="mb-1 fw-bold text-light">How Others Are Wearing It</h5>
    <button type="button" class="btn btn-danger">Shop</button>
  </div>
      </div>
    </div>
    <div class="col-6">
      <div class="ratio ratio-1x1 position-relative ">
        <img src="/img/fu3.jpeg" class="img-fluid" alt="...">
         <div class="position-absolute bottom-0 start-0 text-black p-2">
    <h5 class="mb-1 fw-bold text-light">How Others Are Wearing It</h5>
    <button type="button" class="btn btn-danger">Shop</button>
  </div>
      </div>
    </div>
    <div class="col-6">
      <div class="ratio ratio-1x1 position-relative ">
        <img src="/img/fu5.jpeg" class="img-fluid" alt="...">
        <div class="position-absolute bottom-0 start-0 text-black p-2">
    <h5 class="mb-1 fw-bold text-light">How Others Are Wearing It</h5>
    <button type="button" class="btn btn-danger">Shop</button>
  </div>
      </div>
    </div>
  </div>
</div>



  <h4 class="fw-bold ms-3 mb-3 mt-5">Colour of the Season: Burgundy Brown</h4>

<div class="container-fluid px-3">
  <div class="d-flex overflow-auto gap-3 season-scroll">

    <div class="season-card position-relative"
         v-for="item in list"
         :key="item.id"
         style="flex: 0 0 auto; width: 350px; height: 350px;">

      <div class="season-img-wrapper">
        <img :src="`/img/${item.images[0]}`" class="season-img" />
      </div>

      <div class="position-absolute bottom-0 start-0 p-3">
        <h5 class="fw-bold text-light">{{ item.name }}</h5>
      </div>

    </div>

  </div>
</div>





<div class="container mt-5">
  <h2 class="text-center fw-bold mb-4" :style="{ color: textColor }" @mouseover="changeColor">
    Sản Phẩm Nổi Bật
  </h2>

  <div class="row g-4">

    <div class="col-md-3" v-for="item in list" :key="item.id">
      <div class="nike-card">

        <!-- IMAGE -->
        <div class="nike-img-wrapper">
          <img
            v-if="item.images && item.images.length > 0"
            :src="`/img/${item.images[0]}`"
            class="nike-img"
          />
        </div>

        <!-- CONTENT -->
        <div class="mt-3 px-2">
          <p class="text-danger fw-semibold small mb-1">Just In</p>

          <h6 class="fw-bold mb-1">
            <RouterLink :to="`/detail/${item.id}`" class="text-dark text-decoration-none">
              {{ item.name }}
            </RouterLink>
          </h6>
<p class="text-muted small mb-1">{{ getCateName(item.idcate) }}</p>


          <p class="fw-semibold mb-2">{{ formatPrice(item.price) }}đ</p>

          <!-- STATUS -->
          <span class="badge text-bg-success mb-2" v-if="item.quantity > 10">Còn Hàng</span>
          <span class="badge text-bg-warning mb-2" v-else-if="item.quantity > 0">Sắp Hết Hàng</span>
          <span class="badge text-bg-danger mb-2" v-else>Hết Hàng</span>

          <!-- BUTTONS -->
          <div class="d-flex gap-2 mt-3">
            <button class="btn btn-dark btn-sm flex-fill rounded-5">Mua Ngay</button>
            <button class="btn btn-outline-dark btn-sm flex-fill rounded-5">Thêm vào giỏ</button>
          </div>
        </div>

      </div>
    </div>

  </div>
</div>


<h4 class="fw-bold ms-3 mb-3 mt-5">Shop by Sport</h4>

<div class="container-fluid px-3">
  <div class="d-flex overflow-auto gap-3 sport-scroll">

    <div class="sport-card"
         v-for="item in listSport"
         :key="item.id"
         style="flex: 0 0 auto; width: 350px; height: 350px;">

      <div class="sport-img-wrapper">
        <img :src="`/img/${item.image}`" class="sport-img" />
      </div>

      <div class="position-absolute bottom-0 start-0 p-2">
        <h5 class="fw-bold text-light">{{ item.name }}</h5>
      </div>

    </div>

  </div>
</div>




</template>
<style>
.nike-card {
  cursor: pointer;
  transition: 0.3s;
}

.nike-img-wrapper {
  width: 100%;
  height: 280px;
  overflow: hidden;
  border-radius: 12px;
}

.nike-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.3s;
}

.nike-card:hover .nike-img {
  transform: scale(1.05);
}

.nike-card:hover {
  transform: translateY(-3px);
}


  .scroll-hover::-webkit-scrollbar {
    height: 8px;
    background: transparent;
  }
  .scroll-hover::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 4px;
  }

  /* Mặc định ẩn scrollbar */
  .scroll-hover::-webkit-scrollbar-thumb {
    visibility: hidden;
  }

  /* Khi hover hoặc khi scroll -> hiện scrollbar */
  .scroll-hover:hover::-webkit-scrollbar-thumb,
  .scroll-hover:active::-webkit-scrollbar-thumb {
    visibility: visible;
  }
  .sport-card {
  cursor: pointer;
  transition: 0.3s;
}

.sport-img-wrapper {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 12px;
}

.sport-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.35s ease;
}

.sport-card:hover .sport-img {
  transform: scale(1.07);
}

.sport-card:hover {
  transform: translateY(-3px);
}
.sport-scroll::-webkit-scrollbar {
  height: 8px;
  background: transparent;
}
.sport-scroll::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 4px;
  visibility: hidden;
}

.sport-scroll:hover::-webkit-scrollbar-thumb,
.sport-scroll:active::-webkit-scrollbar-thumb {
  visibility: visible;
}

/* Colour of the Season: Burgundy Brown */

/* ---- CARD ---- */
.season-card {
  cursor: pointer;
  transition: 0.3s;
}

.season-img-wrapper {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 12px;
}

.season-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.35s ease;
}

/* Hover zoom */
.season-card:hover .season-img {
  transform: scale(1.07);
}

.season-card:hover {
  transform: translateY(-3px);
}

/* ---- SCROLL ---- */
.season-scroll::-webkit-scrollbar {
  height: 8px;
  background: transparent;
}
.season-scroll::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 4px;
  visibility: hidden;
}

/* Show scrollbar on hover */
.season-scroll:hover::-webkit-scrollbar-thumb {
  visibility: visible;
}



</style>

