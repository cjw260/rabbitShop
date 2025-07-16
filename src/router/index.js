import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index-login.vue'
import Layout from '@/views/Layout/index-layout.vue'
import Category from '@/views/category/index-category.vue'
import Home from '@/views/Home/index-home.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path:'/',
      component: Layout,
      children:[
        {path:'',component:Home},
        {path:'category',component:Category}
      ]
    },{
      path:'/login',
      component:Login
    }
  ],
})

export default router
