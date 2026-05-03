import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
// import DetailView from "../views/DetailView.vue";
// import CartView from "../views/CartView.vue";
import AdCate from '../views/AdCate.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
   
    {
      path: '/product',
      name: 'product',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited. duong dan nen su dung 
      component: () => import('../views/Productview.vue'),
    },
     {
      path: '/detail',
      name: 'ProductDetail',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited. duong dan nen su dung
      component: () => import('../views/DetailView.vue'),
    },
     {
      path: '/admin',
      name: 'admin',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AdminView.vue'),
    },
    {
      path: '/addpro',
      name: 'addpro',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AddPro.vue'),
    },
     {
      path: '/product',
      name: 'product',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/Productview.vue'),
    },
     {
      path: '/login',
      name: 'login',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/LoginView.vue'),
    },{
      path: '/statistical',
      name: 'statistical',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/StatisticalView.vue'),
    },  
    {
      path: '/detail/:id',// dang du lieu parram bat buoc phai co
      name: 'detail',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited. duong dan nen su dung
      component: () => import('../views/DetailView.vue'),
    },
    {
      path: '/joinin',
      name:'joinin',
      component: () => import('../views/JoinInView.vue')
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../views/CartView.vue')
    },
    {
      path: '/editpro/:id',
      name: 'editpro',
      component: () => import('../views/EditPro.vue'),
    },
    {
    path: "/admin/categories",
    name: "AdCate",
    component: () => import('../views/AdCate.vue')
  }
  ],
})

export default router
