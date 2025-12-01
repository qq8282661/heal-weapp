<template>
  <view class="index">
    <nut-cell @click="() => Taro.navigateTo({ url: '/pages/code/index' })" class=""
      >我的就诊码</nut-cell
    >
    <nut-cell @click="() => Taro.navigateTo({ url: '/pages/safe/index' })" class=""
      >账号与安全</nut-cell
    >
    <nut-cell
      @click="() => Taro.navigateTo({ url: '/pages/web/index?url=https://rt.vscloud.vip' })"
      class=""
      >用户协议</nut-cell
    >
    <nut-cell
      @click="() => Taro.navigateTo({ url: '/pages/web/index?url=https://rt.vscloud.vip' })"
      class=""
      >隐私政策</nut-cell
    >
  </view>
</template>

<script setup>
import { ref, defineComponent } from 'vue'
import Taro from '@tarojs/taro'
defineComponent({ name: 'MinePage' })
const show = ref(false)
const onClick = () => {
  show.value = true
}
</script>
