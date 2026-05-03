<script setup>
import { RouterLink } from 'vue-router';
import { ref , onMounted } from 'vue';
import axios from 'axios';

// ====================== CATEGORY ======================

const listCates = ref([])
const selectedCate = ref(null)   // lưu lại category đang chọn

const getCates  = async()=>{
  try{
    const res = await axios.get('http://localhost:3000/categories')
    listCates.value = res.data
  }catch(error){
    console.log(error);
  }
}

const listProCates = ref([])
const check = ref(false)

const changCate = (idcate)=>{
  selectedCate.value = idcate       // lưu idcate
  getProByCates(idcate)

  check.value = "cate"

  isCate.value = true
  isGender.value = false
}

const getProByCates = async(idcate)=>{
  try{
    const res = await axios.get(`http://localhost:3000/products?idcate=${idcate}`)
    listProCates.value = res.data
  }catch(error){
    console.log(error);
  }
}


// ====================== GENDER ======================

const listGender = ref([])
const isCate = ref(false)
const isGender = ref(false)

const getGender = async (gender) => {
  try {

    // nếu có category → lọc theo cả 2
    let url = `http://localhost:3000/products?gender=${gender}`

    if (selectedCate.value) {
      url = `http://localhost:3000/products?gender=${gender}&idcate=${selectedCate.value}`
    }

    const res = await axios.get(url)
    listGender.value = res.data

    check.value = "gender"
  } catch (error) {
    console.log(error);
  }
}

const changeGender = (gender) =>{
  getGender(gender)
  isGender.value = true
  isCate.value = false
}


// ====================== GET ALL PRODUCTS ======================

const listProducts = ref([])

const getProduct = async()=>{
  try{
    const res = await axios.get('http://localhost:3000/products')
    listProducts.value = res.data;
  }catch(error){
    console.log(error);
  }
}

onMounted(()=>{
  getProduct()
  getCates()
})

const formatPrice = (v) => {
  return v.toLocaleString("vi-VN");
};
</script>


<template>
  <div class="container-fluid">
    <div class="row">
      <!-- Sidebar -->
      <div class="col-md-3 col-lg-2 border-end p-3 ">
        <!-- Danh mục -->
        <ul class="list-unstyled mb-4 ms-4">
          <li
            class="mb-2 fw-semibold"
            type="button"
            v-for="item in listCates"
            :key="item.id"
            @click="changCate(item.idcate)"
          >
            <a href="#" class="text-dark text-decoration-none">{{ item.name }}</a>
          </li>
        </ul>

        <hr />

        <!-- Accordion -->
        <div class="accordion accordion-flush md-3 " id="sidebarFilters">
          
          <!-- Gender -->
          <div class="accordion-item">
            <h2 class="accordion-header" id="headingGender">
              <button
                class="accordion-button collapsed fw-semibold"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseGender"
              >
                Gender
              </button>
            </h2>
            <div id="collapseGender" class="accordion-collapse collapse">
              <div class="accordion-body py-1">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    id="men"
                    @change="changeGender('men')"
                  >
                  <label class="form-check-label" for="men">Men</label>
                </div>

                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    id="women"
                    @change="changeGender('women')"
                  >
                  <label class="form-check-label" for="women">Women</label>
                </div>
              </div>
            </div>
          </div>
  <div class="accordion-item">
            <h2 class="accordion-header" id="headingSale">
              <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSale" aria-expanded="false" aria-controls="collapseSale">
                Sale
              </button>
            </h2>
            <div id="collapseSale" class="accordion-collapse collapse" data-bs-parent="#sidebarFilters">
              <div class="accordion-body py-1">
                <p class="mb-1">Sale</p>
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <h2 class="accordion-header" id="headingSSize">
              <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSSize" aria-expanded="false" aria-controls="collapseSSize">
                Size
              </button>
            </h2>
            <div id="collapseSSize" class="accordion-collapse collapse" data-bs-parent="#sidebarFilters">
              <div class="accordion-body py-1">
             <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="37">
                  <label class="form-check-label" for="37">37</label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="38">
                  <label class="form-check-label" for="38">38</label>

              </div>
               <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="39">
                  <label class="form-check-label" for="39">39</label>

              </div>
               <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="40">
                  <label class="form-check-label" for="40">40</label>

              </div>
               <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="41">
                  <label class="form-check-label" for="41">41</label>

              </div>
               <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="42">
                  <label class="form-check-label" for="42">42</label>

              </div>
            </div>
          </div>
                    </div>


                <div class="accordion-item">
            <h2 class="accordion-header" id="headingColor">
              <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseColor" aria-expanded="false" aria-controls="collapseColor">
                Color
              </button>
            </h2>
            <div id="collapseColor" class="accordion-collapse collapse" data-bs-parent="#sidebarFilters">
              <div class="accordion-body py-1">
                <div class="form-check">
                <button type="button" class="btn btn-primary mt-2">Primary</button>
                <button type="button" class="btn btn-secondary mt-2">Secondary</button>
                <button type="button" class="btn btn-success mt-2">Success</button>
                <button type="button" class="btn btn-danger mt-2">Danger</button>
                <button type="button" class="btn btn-warning mt-2">Warning</button>
                <button type="button" class="btn btn-info mt-2 d-flex">Info</button>
                <button type="button" class="btn btn-light mt-2 d-flex">Light</button>
                <button type="button" class="btn btn-dark mt-2 d-flex">Dark</button>

                </div>
               
              </div>
            </div>
          </div>

                <div class="accordion-item">
            <h2 class="accordion-header" id="headingShoeHeight">
              <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseShoeHeight" aria-expanded="false" aria-controls="collapseShoeHeight">
                Shoe Height
              </button>
            </h2>
            <div id="collapseShoeHeight" class="accordion-collapse collapse" data-bs-parent="#sidebarFilters">
              <div class="accordion-body py-1">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="low">
                  <label class="form-check-label" for="low">Low Top</label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="mid">
                  <label class="form-check-label" for="mid">Mid Top</label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="high">
                  <label class="form-check-label" for="high">High Top</label>
                </div>
              </div>
            </div>
          </div>
                <div class="accordion-item">
            <h2 class="accordion-header" id="headingCollection">
              <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseCollection" aria-expanded="false" aria-controls="collapseCollection">
                  Collections
              </button>
            </h2>
            <div id="collapseCollection" class="accordion-collapse collapse" data-bs-parent="#sidebarFilters">
              <div class="accordion-body py-1">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="Motiva">
                  <label class="form-check-label" for="Motiva"> Nike Motiva</label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="P-6000">
                  <label class="form-check-label" for="P-6000">Nike P-6000</label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="v2k">
                  <label class="form-check-label" for="v2k">Nike V2K</label>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Nội dung chính -->
      <div class="col-md-9 col-lg-10 p-4">
        <h3>Product Area</h3>

        <div class="row row-cols-1 row-cols-md-4 g-4 mt-3">

          <!-- FILTER BY CATEGORY -->
          <template v-if="check === 'cate'">
            <div class="col" v-for="item in listProCates" :key="item.id">
              <div class="product-card">
                <div class="img-wrapper">
                  <img
                    v-if="item.images?.length"
                    :src="`/img/${item.images[0]}`"
                    class="product-img"
                  />
                </div>

                <div class="mt-3">
                  <p class="text-danger fw-semibold small mb-1">Just In</p>

                  <h6 class="fw-bold mb-1 text-start">
                    <RouterLink
                      :to="`/detail/${item.id}`"
                      class="text-dark text-decoration-none"
                    >
                      {{ item.name }}
                    </RouterLink>
                  </h6>

                  <p class="text-muted small text-start">
                    {{ item.category || 'Sneaker' }}
                  </p>

                  <p class="fw-semibold text-start">{{ formatPrice(item.price) }}đ</p>

                  <button class="btn btn-dark btn-sm rounded-5 px-4 w-100">Mua Ngay</button>
                </div>
              </div>
            </div>
          </template>

          <!-- FILTER BY GENDER -->
          <template v-else-if="check === 'gender'">
            <div class="col" v-for="item in listGender" :key="item.id">
              <div class="product-card">
                <div class="img-wrapper">
                  <img
                    v-if="item.images?.length"
                    :src="`/img/${item.images[0]}`"
                    class="product-img"
                  />
                </div>

                <div class="mt-3">
                  <p class="text-danger fw-semibold small mb-1">Just In</p>

                  <h6 class="fw-bold mb-1 text-start">
                    <RouterLink
                      :to="`/detail/${item.id}`"
                      class="text-dark text-decoration-none"
                    >
                      {{ item.name }}
                    </RouterLink>
                  </h6>

                  <p class="text-muted small text-start">
                    {{ item.category || 'Sneaker' }}
                  </p>

                  <p class="fw-semibold text-start">{{ formatPrice(item.price) }}đ</p>

                  <button class="btn btn-dark btn-sm rounded-5 px-4 w-100">Mua Ngay</button>
                </div>
              </div>
            </div>
          </template>

          <!-- SHOW ALL PRODUCTS -->
          <template v-else>
            <div class="col" v-for="item in listProducts" :key="item.id">
              <div class="product-card">
                <div class="img-wrapper">
                  <img
                    v-if="item.images?.length"
                    :src="`/img/${item.images[0]}`"
                    class="product-img"
                  />
                </div>

                <div class="mt-3">
                  <p class="text-danger fw-semibold small mb-1">Just In</p>

                  <h6 class="fw-bold mb-1 text-start">
                    <RouterLink
                      :to="`/detail/${item.id}`"
                      class="text-dark text-decoration-none"
                    >
                      {{ item.name }}
                    </RouterLink>
                  </h6>

                  <p class="text-muted small text-start">
                    {{ item.category || 'Sneaker' }}
                  </p>

                  <p class="fw-semibold text-start">{{ formatPrice(item.price) }}đ</p>

                  <button class="btn btn-dark btn-sm rounded-5 px-4 w-100">Mua Ngay</button>
                </div>
              </div>
            </div>
          </template>

        </div>
      </div>

    </div>
  </div>
</template>


<style scoped>
.product-card {
  cursor: pointer;
}

.img-wrapper {
  width: 100%;
  height: 260px;
  overflow: hidden;
  background: #f6f6f6;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.3s ease;
}

.product-card:hover .product-img {
  transform: scale(1.05);
}
</style>
