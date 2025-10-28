import { createRouter, createWebHistory } from 'vue-router'
import ProductOverview from '../components/Molecules/ProductOverview.vue'
import ProductDetail from '../components/Molecules/ProductDetail.vue'

const routes = [
  {
    path: '/',
    name: 'ProductOverview',
    component: ProductOverview
  },
  {
    path: '/products/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
