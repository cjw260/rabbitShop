<template>
  <div class="headerContainer" style="width: 100%;height: 100px;background-color: white;display: flex;justify-content: space-between;">
    <div class="leftContainer" style="display: flex;height: 100%;width: 650px;margin-left: 100px;">
        <div class="logo"><img src="@/assets/images/logo.png"></div>
        <div class="tab" style="display: flex;">
            <div class="tab-items">首页</div>
            <div class="tab-items">居家</div>
            <div class="tab-items">美食</div>
            <div class="tab-items">服饰</div>
        </div>
    </div>
    <div class="rightContainer" style="width: 30px;height: 100%;display: flex;align-items: center;margin-right: 300px;">
        <div >
            <input type="text" style="border-bottom: 1px solid #D3D0CC;" placeholder="搜搜看">
        </div>
        
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
.tab-items{
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    width: 100px;
    cursor: pointer;
}
.tab-items:hover{
    color: #27ba9b;
}
</style>