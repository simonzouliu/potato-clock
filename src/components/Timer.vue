<template>
  <div class="timer flex flex-col items-center gap-2">
    <ProgressRing
      :size="200"
      :stroke-width="8"
      :progress="timerStore.progress"
      :fg-color="timerStore.statusColor"
      :bg-color="bgColor"
    >
      <span class="text-4xl font-bold tracking-wider" :style="{ color: timerStore.statusColor }">
        {{ timerStore.formattedTime }}
      </span>
      <span class="text-sm font-medium" :style="{ color: timerStore.statusColor }">
        {{ timerStore.statusLabel }}
      </span>
      <span class="text-xs text-text-muted">
        🍅 {{ timerStore.currentPomodoroCount }}/{{ timerStore.longBreakInterval }}
      </span>
    </ProgressRing>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ProgressRing from './ProgressRing.vue'
import { useTimerStore } from '../stores/timer'

const timerStore = useTimerStore()

const bgColor = computed(() => {
  const bgColors = {
    idle: '#E0D5CF',
    working: '#FFD4C4',
    short_break: '#D4F5E6',
    long_break: '#D8EAF2'
  }
  return bgColors[timerStore.status]
})
</script>
