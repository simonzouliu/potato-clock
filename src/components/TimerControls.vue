<template>
  <div class="timer-controls flex items-center justify-center gap-3">
    <!-- 开始/暂停按钮 -->
    <button
      v-if="!timerStore.isRunning"
      class="control-btn w-12 h-12 rounded-full bg-work text-white text-xl shadow-lg hover:bg-accent hover:shadow-xl flex items-center justify-center"
      @click="timerStore.start()"
    >
      ▶
    </button>
    <button
      v-else
      class="control-btn w-12 h-12 rounded-full bg-accent text-white text-xl shadow-lg hover:shadow-xl flex items-center justify-center"
      @click="timerStore.pause()"
    >
      ⏸
    </button>

    <!-- 重置按钮 -->
    <button
      class="control-btn w-10 h-10 rounded-full bg-white border-2 border-border text-text-light text-sm shadow hover:bg-bg-warm flex items-center justify-center"
      @click="timerStore.reset()"
    >
      ↺
    </button>

    <!-- 跳过按钮 -->
    <button
      v-if="timerStore.status !== 'idle'"
      class="control-btn w-10 h-10 rounded-full bg-white border-2 border-border text-text-light text-sm shadow hover:bg-bg-warm flex items-center justify-center"
      @click="timerStore.skip()"
    >
      ⏭
    </button>
  </div>
</template>

<script setup>
import { useTimerStore } from '../stores/timer'

const timerStore = useTimerStore()
</script>

<style scoped>
.control-btn {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.control-btn:hover {
  transform: scale(1.1);
}
.control-btn:active {
  transform: scale(0.95);
}
</style>
