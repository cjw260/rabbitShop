<script setup>
import HomeBanner from './components/HomeBanner.vue';
import HomeCategory from './components/HomeCategory.vue';
import HomeHot from './components/HomeHot.vue';
import HomeProduct from './components/HomeProduct.vue';
import HomeNew from './components/HomeNew.vue';

</script>
<template>
  <div class="container" style="display: flex;">
    <HomeCategory></HomeCategory>
    <HomeBanner></HomeBanner>
  </div>
  <HomeNew></HomeNew>
  <HomeHot></HomeHot>
  <HomeProduct></HomeProduct>
<!--   <HomePanel title="人气推荐" sub-title="人气推荐&nbsp;&nbsp;好多商品"><div style="margin-left: 220px;margin-top: 50px;margin-bottom: 50px;">我是人气推荐的插槽</div></HomePanel> -->
</template>

<style scoped>

</style>