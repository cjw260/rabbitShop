<script setup>
import { useUserStore } from "@/stores/user";
import { useRouter } from "vue-router";
const router = useRouter();
const userStore = useUserStore();
const handelClearUser = () => {
  userStore.clearUserInfo();
  router.push('/login');
};
</script>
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
      v-if="userStore.userInfo.token"
    >
      <div class="choose" style="border-right: 0.5px solid #f5f5f5">
        {{ userStore.userInfo.account }}
      </div>
      <el-popconfirm
        title="确定退出吗？"
        confirm-button-text="确认"
        cancel-button-text="取消"
        @confirm="handelClearUser()"
      >
        <template #reference>
          <div class="choose" style="border-right: 0.5px solid #f5f5f5">
            退出登录
          </div>
        </template>
      </el-popconfirm>
      <div class="choose" style="border-right: 0.5px solid #f5f5f5">
        我的订单
      </div>
      <div class="choose">会员中心</div>
    </div>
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
      v-else
    >
      <div
        @click="$router.push('/login')"
        class="choose"
        style="border-right: 0.5px solid #f5f5f5"
      >
        请先登录
      </div>
      <div class="choose" style="border-right: 0.5px solid #f5f5f5">
        帮助中心
      </div>
      <div class="choose">关于我们</div>
    </div>
  </div>
</template>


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