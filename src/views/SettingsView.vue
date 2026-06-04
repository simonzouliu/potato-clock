<template>
  <div class="settings-view py-4 px-4 overflow-y-auto">
    <h2 class="text-lg font-bold text-text mb-4 flex items-center gap-2">⚙️ 设置</h2>

    <!-- 计时器设置 -->
    <div class="bg-white/70 rounded-2xl p-4 mb-3 shadow-sm border border-border">
      <h3 class="text-sm font-medium text-text mb-3">⏱ 计时器</h3>

      <div class="space-y-4">
        <!-- 工作时长 -->
        <div class="flex items-center justify-between">
          <span class="text-sm text-text">工作时长</span>
          <div class="flex items-center gap-2">
            <button
              class="w-7 h-7 rounded-full bg-border text-text-light text-sm hover:bg-work hover:text-white flex items-center justify-center"
              @click="decrement('workDuration', 1, 1)"
            >−</button>
            <span class="w-10 text-center text-lg font-bold text-accent">{{ settingsStore.workDuration }}</span>
            <button
              class="w-7 h-7 rounded-full bg-border text-text-light text-sm hover:bg-work hover:text-white flex items-center justify-center"
              @click="increment('workDuration', 1, 60)"
            >+</button>
            <span class="text-xs text-text-muted">分钟</span>
          </div>
        </div>

        <!-- 短休息时长 -->
        <div class="flex items-center justify-between">
          <span class="text-sm text-text">短休息时长</span>
          <div class="flex items-center gap-2">
            <button
              class="w-7 h-7 rounded-full bg-border text-text-light text-sm hover:bg-short-break hover:text-white flex items-center justify-center"
              @click="decrement('shortBreakDuration', 1, 1)"
            >−</button>
            <span class="w-10 text-center text-lg font-bold text-accent">{{ settingsStore.shortBreakDuration }}</span>
            <button
              class="w-7 h-7 rounded-full bg-border text-text-light text-sm hover:bg-short-break hover:text-white flex items-center justify-center"
              @click="increment('shortBreakDuration', 1, 30)"
            >+</button>
            <span class="text-xs text-text-muted">分钟</span>
          </div>
        </div>

        <!-- 长休息时长 -->
        <div class="flex items-center justify-between">
          <span class="text-sm text-text">长休息时长</span>
          <div class="flex items-center gap-2">
            <button
              class="w-7 h-7 rounded-full bg-border text-text-light text-sm hover:bg-long-break hover:text-white flex items-center justify-center"
              @click="decrement('longBreakDuration', 1, 1)"
            >−</button>
            <span class="w-10 text-center text-lg font-bold text-accent">{{ settingsStore.longBreakDuration }}</span>
            <button
              class="w-7 h-7 rounded-full bg-border text-text-light text-sm hover:bg-long-break hover:text-white flex items-center justify-center"
              @click="increment('longBreakDuration', 1, 60)"
            >+</button>
            <span class="text-xs text-text-muted">分钟</span>
          </div>
        </div>

        <!-- 长休息间隔 -->
        <div class="flex items-center justify-between">
          <span class="text-sm text-text">长休息间隔</span>
          <div class="flex items-center gap-2">
            <button
              class="w-7 h-7 rounded-full bg-border text-text-light text-sm hover:bg-accent hover:text-white flex items-center justify-center"
              @click="decrement('longBreakInterval', 1, 1)"
            >−</button>
            <span class="w-10 text-center text-lg font-bold text-accent">{{ settingsStore.longBreakInterval }}</span>
            <button
              class="w-7 h-7 rounded-full bg-border text-text-light text-sm hover:bg-accent hover:text-white flex items-center justify-center"
              @click="increment('longBreakInterval', 1, 10)"
            >+</button>
            <span class="text-xs text-text-muted">个番茄</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 通知设置 -->
    <div class="bg-white/70 rounded-2xl p-4 mb-3 shadow-sm border border-border">
      <h3 class="text-sm font-medium text-text mb-3">🔔 通知</h3>
      <div class="space-y-3">
        <!-- 桌面通知 -->
        <div class="flex items-center justify-between">
          <span class="text-sm text-text">桌面通知</span>
          <button
            class="toggle-btn w-12 h-6 rounded-full transition-all duration-300 flex items-center px-1"
            :class="settingsStore.notificationEnabled ? 'bg-work justify-end' : 'bg-border justify-start'"
            @click="toggleSetting('notificationEnabled')"
          >
            <span class="w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300"></span>
          </button>
        </div>
        <!-- 提示音 -->
        <div class="flex items-center justify-between">
          <span class="text-sm text-text">提示音</span>
          <button
            class="toggle-btn w-12 h-6 rounded-full transition-all duration-300 flex items-center px-1"
            :class="settingsStore.soundEnabled ? 'bg-short-break justify-end' : 'bg-border justify-start'"
            @click="toggleSetting('soundEnabled')"
          >
            <span class="w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300"></span>
          </button>
        </div>
        <!-- 自动开始休息 -->
        <div class="flex items-center justify-between">
          <span class="text-sm text-text">自动开始休息</span>
          <button
            class="toggle-btn w-12 h-6 rounded-full transition-all duration-300 flex items-center px-1"
            :class="settingsStore.autoStartBreak ? 'bg-long-break justify-end' : 'bg-border justify-start'"
            @click="toggleSetting('autoStartBreak')"
          >
            <span class="w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300"></span>
          </button>
        </div>
        <!-- 自动开始工作 -->
        <div class="flex items-center justify-between">
          <span class="text-sm text-text">自动开始工作</span>
          <button
            class="toggle-btn w-12 h-6 rounded-full transition-all duration-300 flex items-center px-1"
            :class="settingsStore.autoStartWork ? 'bg-work justify-end' : 'bg-border justify-start'"
            @click="toggleSetting('autoStartWork')"
          >
            <span class="w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300"></span>
          </button>
        </div>
      </div>
    </div>

    <!-- 保存按钮 -->
    <button
      class="w-full py-3 rounded-2xl bg-work text-white font-medium text-sm shadow-md hover:bg-accent hover:shadow-lg transition-all duration-200"
      @click="saveSettings"
    >
      保存设置
    </button>

    <!-- 保存成功提示 -->
    <div
      v-if="showSaved"
      class="fixed top-20 left-1/2 -translate-x-1/2 bg-short-break text-text px-4 py-2 rounded-full shadow-lg text-sm font-medium animate-bounce z-50"
    >
      ✅ 设置已保存
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useSettingsStore } from '../stores/settings'
import { useTimerStore } from '../stores/timer'

const settingsStore = useSettingsStore()
const timerStore = useTimerStore()
const showSaved = ref(false)

function increment(field, step, max) {
  if (settingsStore[field] < max) {
    settingsStore[field] += step
  }
}

function decrement(field, step, min) {
  if (settingsStore[field] > min) {
    settingsStore[field] -= step
  }
}

function toggleSetting(field) {
  settingsStore[field] = !settingsStore[field]
}

async function saveSettings() {
  await settingsStore.saveSettings()
  timerStore.updateSettings({
    work_duration: settingsStore.workDuration,
    short_break_duration: settingsStore.shortBreakDuration,
    long_break_duration: settingsStore.longBreakDuration,
    long_break_interval: settingsStore.longBreakInterval
  })

  showSaved.value = true
  setTimeout(() => {
    showSaved.value = false
  }, 1500)
}
</script>
