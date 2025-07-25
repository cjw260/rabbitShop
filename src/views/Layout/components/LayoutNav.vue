<template>
  <div
    class="navMain"
    style="
      width: 100%;
      background-color: #2c2c2c;
      height: 60px;
      display: flex;
      align-items: center;
     
    "
  >
    <div
      class="container"
      style="
        height: 30%;
        width: 400px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        right: -400px;
      "
    >
      <div class="choose" style="border-right: 0.5px solid #f5f5f5">周杰伦</div>
      <div class="choose" style="border-right: 0.5px solid #f5f5f5">退出登录</div>
      <div class="choose" style="border-right: 0.5px solid #f5f5f5">我的订单</div>
      <div class="choose">会员中心</div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.choose {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100%;
  cursor: pointer;
  color: #f5f5f5;
}
.choose:hover {
  color: #27ba9b;
}
</style>