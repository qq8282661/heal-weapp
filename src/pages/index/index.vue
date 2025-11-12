<template>
  <view class="index">
    <nut-button type="primary" @click="onClick"
      >按钮{{ counter.count }}</nut-button
    >
    <nut-toast v-model:visible="show" msg="你成功了" />
  </view>
</template>

<script setup>
defineComponent({ name: "IndexPage" });
import { useCounterStore } from "src/store";
import { defineComponent, ref } from "vue";
const counter = useCounterStore();
const show = ref(false);
const onClick = () => {
  show.value = true;
  counter.count++;
};
</script>
