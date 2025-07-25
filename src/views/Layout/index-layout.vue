<script setup>
import LayoutNav from './components/LayoutNav.vue';
import LayoutHeader from './components/LayoutHeader.vue';
import LayoutFooter from './components/LayoutFooter.vue';

import { useCategoryStore } from "@/stores/category"
import { onMounted } from 'vue';
const categoryStore = useCategoryStore()
onMounted(() =>{
  categoryStore.getCategoryList()
})
</script>

<template>
  <div>
    <!-- 二级路由出口 -->
     <LayoutNav></LayoutNav>
     <LayoutHeader></LayoutHeader>
    <router-view></router-view>
    <LayoutFooter></LayoutFooter>
  </div>
</template>



<style scoped>

</style>