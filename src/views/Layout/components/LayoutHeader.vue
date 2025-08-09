<script setup>
import { onMounted } from "vue";
import { useScroll } from "@vueuse/core";
import { useCategoryStore } from "@/stores/category";
import HeaderCart from "@/views/Layout/components/HeaderCart.vue";
const categoryStore = useCategoryStore();
const { y } = useScroll(window);

onMounted(() => {});
</script>
<template>
  <div
    class="headerContainer"
    :class="{ nav: y > 78 }"
    style="
      width: 100%;
      height: 100px;
      background-color: white;
      display: flex;
      justify-content: space-between;
    "
  >
    <div
      class="leftContainer"
      style="display: flex; height: 100%; width: 880px; margin-left: 100px"
    >
      <div class="logo"><img src="@/assets/images/logo.png" /></div>
      <div class="tab" style="display: flex">
        <div v-for="item in categoryStore.categoryList" :key="item.id">
          <router-link
            active-class="active"
            class="tab-items"
            :to="`/category/${item.id}`"
            >{{ item.name }}</router-link
          >
        </div>
      </div>
    </div>
    <div
      class="rightContainer"
      style="
        width: 30px;
        height: 100%;
        display: flex;
        align-items: center;
        margin-right: 400px;
      "
    >
      <div>
        <input
          type="text"
          style="border-bottom: 1px solid #d3d0cc"
          placeholder="搜搜看"
        />
      </div>
      <div style="height: 30px;width: 30px;margin-left:15px;">
        <HeaderCart></HeaderCart>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tab-items {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  width: 70px;
  cursor: pointer;
}
.tab-items:hover {
  color: #27ba9b;
}
.nav {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  z-index: 100;
}
.active {
  color: #27ba9b;
}
</style>