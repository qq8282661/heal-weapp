<template>
  <view class="index">
    <h1>我的</h1>
    <nut-button type="primary" @click="onClick">按钮</nut-button>
    <nut-toast v-model:visible="show" msg="你成功了" />
  </view>
</template>

<script setup>
defineComponent({ name: "MinePage" });
import { ref } from "vue";
const show = ref(false);
const onClick = () => {
  show.value = true;
};
</script>
