<script setup>
import { useCartStore } from "@/stores/cart";
import { onMounted, ref } from "vue";
import { getCheckInfoAPI } from "@/apis/checkout";
const cartStore = useCartStore();
const radio1 = ref("1");
const radio2 = ref("1");
const checkInfo = ref({});
const defaultAddress = ref({});
const dialogVisible = ref(false);
const getCheckInfo = async () => {
  const res = await getCheckInfoAPI();
  checkInfo.value = res.result;
  console.log(checkInfo.value);
  const item = checkInfo.value.userAddresses.find(
    (item) => item.isDefault === 0
  );
  defaultAddress.value = item;
};
onMounted(() => getCheckInfo());
</script>


<template>
  <div
    class="checkoutContainer"
    style="width: 100%; display: flex; justify-content: center"
  >
    <div
      class="checkoutMainContainer"
      style="
        width: 1240px;
        background-color: white;
        padding: 20px;
        margin-top: 30px;
        margin-bottom: 30px;
        border-radius: 10px;
      "
    >
      <div class="header">收货地址</div>
      <el-divider />
      <div
        class="userMessageContainer"
        style="
          width: 100%;
          height: 100px;
          padding: 20px 0 20px 0;
          display: flex;
        "
      >
        <div class="leftContainer" style="height: 100%; width: 70%">
          <div style="width: 100%; display: flex">
            <div style="color: #c0c0c0">收&nbsp;&nbsp;货&nbsp;&nbsp;人：</div>
            <div>{{ defaultAddress.receiver }}</div>
          </div>
          <div style="width: 100%; display: flex; margin-top: 5px">
            <div style="color: #c0c0c0">联系方式：</div>
            <div>{{ defaultAddress.contact }}</div>
          </div>
          <div style="width: 100%; display: flex; margin-top: 5px">
            <div style="color: #c0c0c0">收货地址：</div>
            <div>{{ defaultAddress.fullLocation }}</div>
          </div>
        </div>
        <div class="rightContainer" style="height: 100%; width: 30%">
          <el-button @click="dialogVisible = true">切换地址</el-button>
          <el-button>添加地址</el-button>
        </div>
      </div>
      <el-divider />
      <div class="header">商品信息</div>
      <el-divider />
      <div class="goodsContainer" style="width: 100%">
        <div
          class="goodsHeaderContainer"
          style="
            width: 100%;
            height: 50px;
            background-color: #f3f3f3;
            display: flex;
          "
        >
          <div
            style="
              width: 50%;
              display: flex;
              justify-content: center;
              align-items: center;
              font-weight: 700;
            "
          >
            商品信息
          </div>
          <div
            style="
              width: 12.5%;
              display: flex;
              justify-content: center;
              align-items: center;
              font-weight: 700;
            "
          >
            单价
          </div>
          <div
            style="
              width: 12.5%;
              display: flex;
              justify-content: center;
              align-items: center;
              font-weight: 700;
            "
          >
            数量
          </div>
          <div
            style="
              width: 12.5%;
              display: flex;
              justify-content: center;
              align-items: center;
              font-weight: 700;
            "
          >
            小计
          </div>
          <div
            style="
              width: 12.5%;
              display: flex;
              justify-content: center;
              align-items: center;
              font-weight: 700;
            "
          >
            实付
          </div>
        </div>
        <div
          class="goodsItem"
          style="width: 100%; height: 100px; display: flex"
        >
          <div
            class="imgContainer"
            style="
              width: 50%;
              display: flex;
              justify-content: center;
              align-items: center;
              padding: 10px;
            "
          >
            <img :src="cartStore.cartList[0].picture" />
            <div style="height: 100%; width: 80%; padding: 0 5px 0 10px">
              <div>
                {{ cartStore.cartList[0].name }}
              </div>
              <div style="margin-top: 5px; color: #c0c0c0; font-size: 13px">
                {{ cartStore.cartList[0].attrsText }}
              </div>
            </div>
          </div>
          <div
            style="
              width: 12.5%;
              display: flex;
              justify-content: center;
              align-items: center;
            "
          >
            &yen;{{ cartStore.cartList[0].price }}
          </div>
          <div
            style="
              width: 12.5%;
              display: flex;
              justify-content: center;
              align-items: center;
            "
          >
            {{ cartStore.cartList[0].count }}
          </div>
          <div
            style="
              width: 12.5%;
              display: flex;
              justify-content: center;
              align-items: center;
            "
          >
            &yen;{{
              (
                cartStore.cartList[0].count * cartStore.cartList[0].price
              ).toFixed(2)
            }}
          </div>
          <div
            style="
              width: 12.5%;
              display: flex;
              justify-content: center;
              align-items: center;
            "
          >
            &yen;{{
              (
                cartStore.cartList[0].count * cartStore.cartList[0].price
              ).toFixed(2)
            }}
          </div>
        </div>
      </div>
      <el-divider />
      <div class="header">配送时间</div>
      <el-divider />
      <div class="time" style="width: 100%; height: 50px">
        <el-radio-group v-model="radio1" size="large">
          <el-radio-button label="不限送货时间：周一至周日" value="1" />
          <el-radio-button
            style="
              margin-left: 10px;
              border-left: 1px solid #dcdfe6;
              border-radius: 0;
            "
            label="工作日送货：周一至周五"
            value="2"
          />
          <el-radio-button
            style="
              margin-left: 10px;
              border-left: 1px solid #dcdfe6;
              border-radius: 0;
            "
            label="双休日、假日送货：周六至周日"
            value="3"
          />
        </el-radio-group>
      </div>
      <el-divider />
      <div class="header">支付方式</div>
      <el-divider />
      <div class="payMethod" style="width: 100%; height: 50px">
        <el-radio-group v-model="radio2" size="large">
          <el-radio-button label="在线支付" value="1" />
          <el-radio-button
            style="
              margin-left: 10px;
              border-left: 1px solid #dcdfe6;
              border-radius: 0;
            "
            label="货到付款"
            value="2"
          />
        </el-radio-group>
      </div>
      <el-divider />
      <div class="header">金额明细</div>
      <el-divider />
      <div
        class="allPayContainer"
        style="
          width: 100%;
          height: 250px;
          display: flex;
          flex-direction: row-reverse;
        "
      >
        <div class="allPayMain" style="height: 100%; width: 25%; padding: 20px">
          <div
            style="
              width: 100%;
              display: flex;
              justify-content: space-between;
              height: 25%;
              align-items: center;
            "
          >
            <div>商品件数：</div>
            <div>3件</div>
          </div>
          <div
            style="
              width: 100%;
              display: flex;
              justify-content: space-between;
              height: 25%;
              align-items: center;
            "
          >
            <div>商品总价：</div>
            <div>&yen;327.00</div>
          </div>
          <div
            style="
              width: 100%;
              display: flex;
              justify-content: space-between;
              height: 25%;
              align-items: center;
            "
          >
            <div>运&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;费：</div>
            <div>&yen;4.00</div>
          </div>
          <div
            style="
              width: 100%;
              display: flex;
              justify-content: space-between;
              height: 25%;
              align-items: center;
            "
          >
            <div>应付金额：</div>
            <div>331.00</div>
          </div>
        </div>
      </div>
      <el-divider />
      <div style="display: flex; flex-direction: row-reverse">
        <el-button type="primary">提交订单</el-button>
      </div>
    </div>
  </div>
  <el-dialog v-model="dialogVisible" title="切换收货地址" width="400">
    <div class="dialogContainer" style="width: 100%">
      <el-scrollbar>
        <div
          class="addressItem"
          style="
            width: 100%;
            height: 90px;
            background-color: aqua;
            padding: 10px 10px 10px 10px;
            display: flex;
            align-items: center;
            flex-wrap: wrap;
          "
        >
          <div style="width: 100%; display: flex;align-items: center;">
            <div>收货人：</div>
            <div>柴柴</div>
          </div>
          <div style="width: 100%; display: flex;align-items: center;">
            <div>联系方式：</div>
            <div>11111111111</div>
          </div>
          <div style="width: 100%; display: flex;align-items: center;">
            <div>收货地址：</div>
            <div>北京</div>
          </div>
        </div>
      </el-scrollbar>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="dialogVisible = false">
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<style scoped>
.header {
  width: 100%;
  height: 50px;
  display: flex;
  align-items: center;
  font-weight: 700;
}
</style>