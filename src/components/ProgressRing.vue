<template>
  <div class="progress-ring-container relative flex items-center justify-center">
    <svg class="progress-ring" :width="size" :height="size">
      <!-- 背景圆环 -->
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="bgColor"
        :stroke-width="strokeWidth"
        opacity="0.3"
      />
      <!-- 进度圆环 -->
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="fgColor"
        :stroke-width="strokeWidth"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        stroke-linecap="round"
        class="transition-all duration-1000 ease-linear"
        :style="{ transform: `rotate(-90deg)`, transformOrigin: '50% 50%' }"
      />
    </svg>
    <!-- 中心内容 -->
    <div class="absolute flex flex-col items-center justify-center gap-1">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: { type: Number, default: 200 },
  strokeWidth: { type: Number, default: 8 },
  progress: { type: Number, default: 0 },
  fgColor: { type: String, default: '#FF8C69' },
  bgColor: { type: String, default: '#FFD4C4' }
})

const radius = computed(() => (props.size - props.strokeWidth) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const dashOffset = computed(() => {
  return circumference.value * (1 - props.progress)
})
</script>

<style scoped>
.progress-ring-container {
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.08));
}
</style>
