<template>
  <div class="daily-summary bg-white/70 rounded-2xl px-5 py-3 mx-4 shadow-sm border border-border">
    <h3 class="text-sm font-medium text-text mb-2">📋 今日专注</h3>
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🍅</span>
        <div>
          <span class="text-2xl font-bold text-accent">{{ count }}</span>
          <span class="text-xs text-text-muted ml-1">个番茄</span>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-2xl">⏱</span>
        <div>
          <span class="text-2xl font-bold text-work">{{ formatDuration(totalDuration) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  count: { type: Number, default: 0 },
  totalDuration: { type: Number, default: 0 }
})

function formatDuration(minutes) {
  if (minutes < 60) return `${minutes}min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}min` : `${h}h`
}
</script>
