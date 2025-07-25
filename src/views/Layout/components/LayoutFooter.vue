<template>
  <div
    class="footerContainer"
    style="background-color: aqua; width: 100%; height: 650px"
  >
    <div
      class="whiteContainer"
      style="
        background-color: white;
        height: 300px;
        display: flex;
        width: 100%;
        justify-content: center;
      "
    >
      <div
        class="itemsContainer"
        style="display: flex; width: 80%; height: 100%; align-items: center"
      >
        <div class="footerItems" style="border-right: 0.3px solid #d3d0cc">
          <div class="title">客户服务</div>
          <div
            class="server"
            style="display: flex; margin-top: 30px; justify-content: center"
          >
            <div class="server-items" style="margin-right: 10px">在线客服</div>
            <div class="server-items">问题反馈</div>
          </div>
        </div>
        <div class="footerItems" style="border-right: 0.3px solid #d3d0cc">
          <div class="title">关注我们</div>
          <div
            class="server"
            style="display: flex; margin-top: 30px; justify-content: center"
          >
            <div class="server-items" style="margin-right: 10px">公众号</div>
            <div class="server-items">微博</div>
          </div>
        </div>
        <div class="footerItems" style="border-right: 0.3px solid #d3d0cc">
          <div class="title">下载APP</div>
          <div
            class="server"
            style="display: flex; margin-top: 30px; justify-content: center"
          >
            <div class="server-items" style="margin-right: 10px">
              <img src="@/assets/images/qrcode.jpg" />
            </div>
            <div>
              <div style="display: flex; justify-content: center">
                扫描二维码
              </div>
              <div style="display: flex; justify-content: center">
                立马下载APP
              </div>
              <div style="display: flex; justify-content: center">
                <input
                  type="button"
                  style="
                    background-color: #27ba9b;
                    color: white;
                    width: 100px;
                    height: 30px;
                    margin-top: 5px;
                  "
                  value="下载页面"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="footerItems">
          <div class="title">服务热线</div>
          <div
            style="
              font-size: 25px;
              display: flex;
              justify-content: center;
              margin-top: 65px;
            "
          >
            400-0000-000
          </div>
          <div
            style="
              font-size: 15px;
              display: flex;
              justify-content: center;
              color: #d3d0cc;
            "
          >
            周一至周日&nbsp;8:00-18:00
          </div>
        </div>
      </div>
    </div>
    <div
      class="blackContainer"
      style="
        background-color: #2c2c2c;
        height: 350px;
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
      "
    >
      <div
        class="textContainer"
        style="
          width: 80%;
          height: 50%;
          border-bottom: 0.3px solid #d3d0cc;
          display: flex;
        "
      >
        <div class="textItems">价格亲民</div>
        <div class="textItems">物流快捷</div>
        <div class="textItems">品质新鲜</div>
      </div>
      <div class="us1" style="width: 100%; height: 20px">
        <div
          class="us1-container"
          style="display: flex; justify-content: center"
        >
          <div class="us1-items">关于我们</div>
          <div class="us1-items">帮助中心</div>
          <div class="us1-items">售后服务</div>
          <div class="us1-items">配送与验收</div>
          <div class="us1-items">商务合作</div>
          <div class="us1-items">搜索推荐</div>
          <div class="us1-items">友情链接</div>
        </div>
      </div>
      <div style="display: flex; justify-content: center; color: #d3d0cc">
        CopyRight @ 小兔鲜儿
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
* {
  border: 0;
  margin: 0;
}
.footerItems {
  height: 70%;
  width: 25%;
}
.title {
  display: flex;
  width: 100%;
  justify-content: center;
  color: #d3d0cc;
  font-size: 20px;
}
.server-items {
  border: 1px solid #d3d0cc;
  width: 100px;
  height: 100px;
  display: flex;
  justify-content: center;
}
.textItems {
  width: 33.3%;
  height: 100%;
  color: #d3d0cc;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 30px;
}
.us1-items {
  color: #d3d0cc;
  display: flex;
  justify-content: center;
  align-items: center;
  border-right: 1px solid #d3d0cc;
  padding: 0 10px;
}
.us1-items:last-child {
  border: 0;
}
</style>