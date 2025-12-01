<template>
  <view class="index">
    <nut-cell class="">我的就诊码</nut-cell>
    <view class="qr-view">
      <view> <QrCode :text="text" /></view>
    </view>
  </view>
</template>

<script setup lang="ts">
import QrCode from 'src/components/QrCode.vue'
import { ref, defineComponent } from 'vue'
defineComponent({ name: 'SafePage' })
const text = ref('https://rt.vscloud.vip/#/')
</script>
<style lang="scss">
.qr-view {
  display: flex;
  justify-content: center;
  align-items: center;
  view {
    border: 2px solid #000;
    border-radius:25px;
    padding: 30px;
  }
}
</style>
