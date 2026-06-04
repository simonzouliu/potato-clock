<template>
  <div class="home-view flex flex-col items-center gap-5 py-4 px-4">
    <!-- 计时器 -->
    <Timer />

    <!-- 操作按钮 -->
    <TimerControls />

    <!-- 进度条 -->
    <div class="w-full max-w-[280px] px-2">
      <div class="flex items-center justify-between text-xs text-text-muted mb-1">
        <span>当前轮次</span>
        <span>{{ timerStore.currentPomodoroCount }} / {{ timerStore.longBreakInterval }}</span>
      </div>
      <div class="progress-bar h-2 rounded-full bg-border overflow-hidden">
        <div
          class="progress-fill h-full rounded-full transition-all duration-500 ease-out"
          :style="{
            width: `${(timerStore.currentPomodoroCount / timerStore.longBreakInterval) * 100}%`,
            backgroundColor: timerStore.statusColor
          }"
        ></div>
      </div>
      <div class="flex items-center justify-between mt-1">
        <span
          v-for="i in timerStore.longBreakInterval"
          :key="i"
          class="w-3 h-3 rounded-full border-2 transition-all duration-300"
          :class="i <= timerStore.currentPomodoroCount
            ? 'border-transparent scale-110'
            : 'border-border bg-white'"
          :style="i <= timerStore.currentPomodoroCount
            ? { backgroundColor: timerStore.statusColor }
            : {}"
        ></span>
      </div>
    </div>

    <!-- 今日统计 -->
    <DailySummary :count="dailyCount" :total-duration="dailyDuration" />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import Timer from '../components/Timer.vue'
import TimerControls from '../components/TimerControls.vue'
import DailySummary from '../components/DailySummary.vue'
import { useTimerStore } from '../stores/timer'
import { useSettingsStore } from '../stores/settings'

const timerStore = useTimerStore()
const settingsStore = useSettingsStore()

const dailyCount = ref(0)
const dailyDuration = ref(0)

onMounted(async () => {
  await settingsStore.loadSettings()
  timerStore.updateSettings({
    work_duration: settingsStore.workDuration,
    short_break_duration: settingsStore.shortBreakDuration,
    long_break_duration: settingsStore.longBreakDuration,
    long_break_interval: settingsStore.longBreakInterval
  })

  // 加载今日统计
  try {
    const today = new Date().toISOString().split('T')[0]
    const result = await window.electronAPI?.getDailyStats(today)
    if (result) {
      dailyCount.value = result.count || 0
      dailyDuration.value = result.total_duration || 0
    }
  } catch (e) {
    console.error('加载今日统计失败:', e)
  }
})

// 监听番茄完成，刷新统计
watch(() => timerStore.currentPomodoroCount, () => {
  loadDailyStats()
})

async function loadDailyStats() {
  try {
    const today = new Date().toISOString().split('T')[0]
    const result = await window.electronAPI?.getDailyStats(today)
    if (result) {
      dailyCount.value = result.count || 0
      dailyDuration.value = result.total_duration || 0
    }
  } catch (e) {
    console.error('加载今日统计失败:', e)
  }
}
</script>

<style scoped>
.progress-bar {
  backdrop-filter: blur(4px);
}
</style>
