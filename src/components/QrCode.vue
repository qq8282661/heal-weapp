<template>
  <image :src="qrSrc" mode="aspectFit" :style="imgStyle" />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import QRCode from 'qrcode-base64'

interface Props {
  text: string // 要编码的字符串
  size?: number // 像素宽高（默认 200）
  margin?: number // 白边（默认 4）
  colorDark?: string // 块颜色（默认 #000000）
  colorLight?: string // 背景色（默认 #FFFFFF）
}

const props = withDefaults(defineProps<Props>(), {
  size: 250,
  margin: 4,
  colorDark: '#000000',
  colorLight: '#FFFFFF'
})

const qrSrc = ref('')

const generate = () => {
  try {
    qrSrc.value = QRCode.drawImg(props.text, {
      typeName: 'image',
      size: props.size,
      margin: props.margin,
      colorDark: props.colorDark,
      colorLight: props.colorLight
    })
  } catch (e) {
    console.error('qr error', e)
    qrSrc.value = ''
  }
}

watch(() => props.text, generate, { immediate: true })

const imgStyle = {
  width: props.size + 'px',
  height: props.size + 'px'
}
</script>
