<template>
  <view class="index">
    <web-view :src="src" />
  </view>
</template>

<script>
import Taro from '@tarojs/taro'
import { ref, defineComponent, onMounted, onload } from 'vue'
defineComponent({ name: 'WebPage' })

export default {
  data: () => ({
    src: '',
    router: null
  }),

  // 可以使用所有的 Vue 生命周期方法
  mounted() {},

  // onLoad
  onLoad(options) {
    this.router = Taro.getCurrentInstance().router
    // console.log(this.router)
    this.src = this.router.params.url
  },

  // onReady
  onReady() {},

  // 对应 onShow
  onShow() {},

  // 对应 onHide
  onHide() {},

  // 对应 onPullDownRefresh
  onPullDownRefresh() {}
}
</script>
<style scoped></style>
