<template>
  <div class="container py-4">

    <!-- ===== TOP BAR ===== -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="fw-bold">Categories</h3>
      <button class="btn btn-dark" @click="resetForm">
        + Add New Category
      </button>
    </div>

    <!-- ===== TABLE ===== -->
    <div class="table-responsive bg-white p-3 shadow-sm rounded mb-5">
      <table class="table align-middle">
        <thead class="table-light">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Slug</th>
            <th>Description</th>
            <th>Image</th>
            <th>Active</th>
            <th class="text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="cate in categories" :key="cate.id">
            <td>#{{ cate.idcate }}</td>
            <td>{{ cate.name }}</td>
            <td>{{ cate.slug }}</td>
            <td>{{ cate.description }}</td>
            <td>
              <img :src="cate.image" width="50" />
            </td>
            <td>
              <span
                class="badge"
                :class="cate.is_active ? 'bg-success' : 'bg-danger'"
              >
                {{ cate.is_active ? "Yes" : "No" }}
              </span>
            </td>
            <td class="text-center">
              <button class="btn btn-outline-warning btn-sm me-2 d-flex align-items-center gap-1" @click="editCate(cate)">
                 <i class="bi bi-pencil-fill"></i> Sửa
              </button>
                 <button 
                class="btn btn-outline-danger btn-sm d-flex align-items-center gap-1"
                @click="deleteCate(cate)"
              >
                <i class="bi bi-trash-fill"></i> Xóa
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- ===== FORM ===== -->
    <form
      class="bg-white p-4 rounded shadow"
      style="max-width:600px;margin:auto"
      @submit.prevent="handleSubmit"
    >
      <h5 class="text-center fw-bold mb-4">
        {{ isEdit ? "Edit Category" : "Add Category" }}
      </h5>

      <div class="mb-3">
        <label>Name</label>
        <input v-model="form.name" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Slug</label>
        <input v-model="form.slug" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Description</label>
        <input v-model="form.description" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Image URL</label>
        <input v-model="form.image" class="form-control" />
      </div>

      <div class="form-check mb-4">
        <input
          type="checkbox"
          class="form-check-input"
          v-model="form.is_active"
          id="activeCheck"
        />
        <label for="activeCheck">Active</label>
      </div>

      <button class="btn btn-dark w-100">
        {{ isEdit ? "Update" : "Add" }}
      </button>

      <button
        v-if="isEdit"
        type="button"
        class="btn btn-secondary w-100 mt-2"
        @click="resetForm"
      >
        Cancel
      </button>
    </form>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue"
import axios from "axios"

//state
const categories = ref([])
const isEdit = ref(false)

const form = reactive({
  id: null,         //  json dùng
  idcate: null,     //  mã hiển thị
  name: "",
  slug: "",
  description: "",
  image: "",
  is_active: true
})

//list
const getCategories = async () => {
  try {
    const res = await axios.get("http://localhost:3000/categories")
    categories.value = res.data
  } catch (err) {
    console.log(err)
  }
}

// add / update
const handleSubmit = async () => {
  if (!form.name) {
    alert("Vui lòng nhập tên danh mục!")
    return
  }

  try {
    if (isEdit.value) {
      // ✅ UPDATE đúng theo id
      await axios.put(
        `http://localhost:3000/categories/${form.id}`,
        { ...form }
      )
    } else {
      // add mới
      const newCate = {
        id: String(Date.now()),    // id thật của json
        idcate: Date.now(),        // mã hiển thị
        name: form.name,
        slug: form.slug,
        description: form.description,
        image: form.image,
        is_active: form.is_active
      }

      await axios.post("http://localhost:3000/categories", newCate)
    }

    resetForm()
    getCategories()
  } catch (err) {
    console.log(err)
  }
}

// edit
const editCate = (cate) => {
  form.id = cate.id          //  quan trọng
  form.idcate = cate.idcate
  form.name = cate.name
  form.slug = cate.slug
  form.description = cate.description
  form.image = cate.image
  form.is_active = cate.is_active

  isEdit.value = true
}

// dè let
const deleteCate = async (cate) => {
  try {
    const resPro = await axios.get(
      `http://localhost:3000/products?idcate=${cate.idcate}`
    )

    if (resPro.data.length > 0) {
      alert("Danh mục đang có sản phẩm, không thể xóa!")
      return
    }

    if (confirm("Bạn chắc chắn muốn xóa?")) {
      //  Xóa theo id
      await axios.delete(
        `http://localhost:3000/categories/${cate.id}`
      )
      getCategories()
    }
  } catch (err) {
    console.log(err)
  }
}

// rì sét
const resetForm = () => {
  form.id = null
  form.idcate = null
  form.name = ""
  form.slug = ""
  form.description = ""
  form.image = ""
  form.is_active = true

  isEdit.value = false
}

// load lại
onMounted(() => {
  getCategories()
})
</script>
