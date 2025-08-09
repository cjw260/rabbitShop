import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index-login.vue'
import Layout from '@/views/Layout/index-layout.vue'
import Category from '@/views/category/index-category.vue'
import Home from '@/views/Home/index-home.vue'
import SubCategory from '@/views/SubCategory/index-subCategory.vue'
import Detail from '@/views/Detail/index-detail.vue'
import CartList from '@/views/CartList/index-cartList.vue'
import Checkout from '@/views/Checkout/index-checkout.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path:'/',
      component: Layout,
      children:[
        {path:'',component:Home},
        {path:'category/:id',component:Category},
        {path:'category/sub/:id',component:SubCategory},
        {path:'Detail/:id',component:Detail},
        {path:'cart',component:CartList},
        {path:'checkout',component:Checkout}
      ]
    },{
      path:'/login',
      component:Login
    }
  ],
  //路由滚动行为定制
  scrollBehavior() {
    return {
      top:0
    }
  }
})

export default router
