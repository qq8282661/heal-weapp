<template>
  <view class="index">
    <nut-cell class="">退出当前账号</nut-cell>
    <nut-cell class="">注销账号</nut-cell>
  </view>
</template>

<script setup>
import { ref, defineComponent } from 'vue'
defineComponent({ name: 'SafePage' })
const show = ref(false)
const onClick = () => {
  show.value = true
}
</script>
