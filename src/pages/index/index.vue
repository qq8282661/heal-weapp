<template>
  <view class="">
    <nut-button  type="primary" @click="onClick">按钮{{ counter.count }}</nut-button>
    <nut-toast v-model:visible="show" msg="你成功了" />
    <nut-switch v-model="val" />
  </view>
</template>

<script setup>

import { useCounterStore } from 'src/store'
import { defineComponent, ref } from 'vue'
defineComponent({ name: 'IndexPage' })
const counter = useCounterStore()
const show = ref(false)
const val = ref(true)
const onClick = () => {
  show.value = true
  counter.count++
}
</script>
<style scoped>

</style>
