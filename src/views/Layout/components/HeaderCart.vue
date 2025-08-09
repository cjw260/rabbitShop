<script setup>
import { onMounted, ref } from "vue";
import { useCartStore } from "@/stores/cart";
const cartStore = useCartStore();
const open = ref(false);
let setTime = null;

const handleOpen = () => {
  setTime = null;
  open.value = true;
};
const handleClose = () => {
  setTime = setTimeout(() => {
    open.value = false;
  }, 300);
};
const cancelClose = () => {
  clearTimeout(setTime);
};
</script>

<template>
  <div class="cart">
    <el-badge :value="cartStore.cartList.length">
      <img
        style="width: 100%; height: 100%"
        src="@/assets/logoimages/购物车空.png"
        @mouseenter="handleOpen"
        @mouseleave="handleClose"
      />
    </el-badge>
  </div>
  <div
    class="hidden"
    v-show="open"
    @mouseenter="cancelClose"
    @mouseleave="handleClose"
  >
    <div class="main" style="width: 100%; height: 85%; padding: 10px">
      <el-scrollbar>
        <div
          class="item"
          style="
            width: 330px;
            height: 95px;
            margin-bottom: 8px;
            border-bottom: 2px solid #f5f5f5;
            display: flex;
            padding: 10px;
          "
          v-for="(item, index) in cartStore.cartList" :key="item.id"
        >
          <div class="goodImg" style="height: 100%; width: 75px; display: flex">
            <img
              style="width: 100%; height: 100%"
              :src="item.picture"
              alt=""
            />
          </div>
          <div
            class="textContainer"
            style="
              height: 100%;
              width: 150px;
              padding: 5px;
              display: flex;
              flex-wrap: wrap;
            "
          >
            <div
              style="
                width: 100%;
                height: 70%;
                font-size: 12px;
                font-weight: 700;
              "
            >
              {{ item.name }}
            </div>
            <div
              style="
                width: 100%;
                height: 30%;
                font-size: 11px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
            >
              {{ item.attrsText }}
            </div>
          </div>
          <div
            class="price"
            style="
              height: 100%;
              width: 65px;
              display: flex;
              align-items: center;
              flex-wrap: wrap;
            "
          >
            <div
              style="
                color: red;
                width: 100%;
                text-align: center;
                margin-top: 15px;
              "
            >
              &yen;{{ item.price }}
            </div>
            <div
              style="
                width: 100%;
                text-align: center;
                margin-bottom: 15px;
                color: #c0c0c0;
              "
            >
              &times;{{ item.count }}
            </div>
          </div>
          <div
            class="del"
            style="
              display: flex;
              align-items: center;
              justify-content: center;
              height: 100%;
              width: 30px;
              font-size: 25px;
              cursor: pointer;
            "
            @click="cartStore.delCart(index)"
          >
            &times;
          </div>
        </div>
      </el-scrollbar>
    </div>
    <div
      class="footer"
      style="
        width: 100%;
        height: 15%;
        background-color: aqua;
        padding: 10px;
        display: flex;
        background-color: #f5f5f5;
      "
    >
      <div class="left" style="width: 50%">
        <div>共 {{ cartStore.allCount }} 件商品</div>
        <div style="color: red">￥{{cartStore.allPrice.toFixed(2)}}</div>
      </div>
      <div
        class="right"
        style="width: 50%; display: flex; flex-direction: row-reverse"
      >
        <div>
          <el-button type="primary" @click="$router.push('/cart')">去购物车结算</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hidden {
  position: absolute;
  width: 350px;
  height: 380px;
  background-color: white;
  right: 220px;
  top: 135px;
  z-index: 100;
  box-shadow: 0 0 10px 1px rgba(0, 0, 0, 0.3);
  border-radius: 8px;
}
.cart {
  height: 30px;
  width: 30px;
  position: relative;
}
.del:hover{
  color: #27ba9b;
}
</style>