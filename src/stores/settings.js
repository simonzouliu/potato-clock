import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  const workDuration = ref(25)
  const shortBreakDuration = ref(5)
  const longBreakDuration = ref(15)
  const longBreakInterval = ref(4)
  const notificationEnabled = ref(true)
  const soundEnabled = ref(true)
  const autoStartBreak = ref(true)
  const autoStartWork = ref(false)
  const isLoaded = ref(false)

  async function loadSettings() {
    try {
      const keys = [
        'work_duration',
        'short_break_duration',
        'long_break_duration',
        'long_break_interval',
        'notification_enabled',
        'sound_enabled',
        'auto_start_break',
        'auto_start_work'
      ]

      for (const key of keys) {
        const value = await window.electronAPI?.getSetting(key)
        if (value !== null && value !== undefined) {
          const mapping = {
            work_duration: workDuration,
            short_break_duration: shortBreakDuration,
            long_break_duration: longBreakDuration,
            long_break_interval: longBreakInterval,
            notification_enabled: notificationEnabled,
            sound_enabled: soundEnabled,
            auto_start_break: autoStartBreak,
            auto_start_work: autoStartWork
          }
          if (mapping[key]) {
            mapping[key].value = value
          }
        }
      }
      isLoaded.value = true
    } catch (e) {
      console.error('加载设置失败:', e)
      isLoaded.value = true
    }
  }

  async function saveSettings() {
    try {
      await window.electronAPI?.setSetting('work_duration', workDuration.value)
      await window.electronAPI?.setSetting('short_break_duration', shortBreakDuration.value)
      await window.electronAPI?.setSetting('long_break_duration', longBreakDuration.value)
      await window.electronAPI?.setSetting('long_break_interval', longBreakInterval.value)
      await window.electronAPI?.setSetting('notification_enabled', notificationEnabled.value)
      await window.electronAPI?.setSetting('sound_enabled', soundEnabled.value)
      await window.electronAPI?.setSetting('auto_start_break', autoStartBreak.value)
      await window.electronAPI?.setSetting('auto_start_work', autoStartWork.value)
    } catch (e) {
      console.error('保存设置失败:', e)
    }
  }

  return {
    workDuration,
    shortBreakDuration,
    longBreakDuration,
    longBreakInterval,
    notificationEnabled,
    soundEnabled,
    autoStartBreak,
    autoStartWork,
    isLoaded,
    loadSettings,
    saveSettings
  }
})
