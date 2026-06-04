// 开发环境下的 electronAPI mock
// 当不在 Electron 环境中运行时（如纯浏览器 Vite dev server），
// 提供 localStorage 模拟的 API

const STORAGE_KEY = 'potato-clock-mock'

function getStore() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

function setStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

// 模拟数据库操作
const mockAPI = {
  minimizeWindow: () => console.log('mock: minimizeWindow'),
  closeWindow: () => console.log('mock: closeWindow'),
  showWindow: () => console.log('mock: showWindow'),

  insertPomodoro: async (data) => {
    const store = getStore()
    if (!store.pomodoros) store.pomodoros = []
    store.pomodoros.push({ id: store.pomodoros.length + 1, ...data })
    setStore(store)
    return { id: store.pomodoros.length }
  },

  getDailyStats: async (date) => {
    const store = getStore()
    const pomodoros = store.pomodoros || []
    const dayPomodoros = pomodoros.filter(p => p.date === date)
    return {
      count: dayPomodoros.length,
      total_duration: dayPomodoros.reduce((sum, p) => sum + (p.duration || 0), 0)
    }
  },

  getRangeStats: async (startDate, endDate) => {
    const store = getStore()
    const pomodoros = store.pomodoros || []
    const rangePomodoros = pomodoros.filter(p => p.date >= startDate && p.date <= endDate)
    const grouped = {}
    rangePomodoros.forEach(p => {
      if (!grouped[p.date]) grouped[p.date] = { date: p.date, count: 0, total_duration: 0 }
      grouped[p.date].count++
      grouped[p.date].total_duration += p.duration || 0
    })
    return Object.values(grouped).sort((a, b) => a.date.localeCompare(b.date))
  },

  getStreak: async () => {
    const store = getStore()
    const pomodoros = store.pomodoros || []
    const dates = [...new Set(pomodoros.map(p => p.date))].sort().reverse()
    let streak = 0
    const today = new Date().toISOString().split('T')[0]
    let checkDate = today
    for (const d of dates) {
      if (d === checkDate) {
        streak++
        const prev = new Date(checkDate)
        prev.setDate(prev.getDate() - 1)
        checkDate = prev.toISOString().split('T')[0]
      } else if (d < checkDate) {
        break
      }
    }
    return streak
  },

  getYearHeatmap: async (year) => {
    const store = getStore()
    const pomodoros = store.pomodoros || []
    const yearPomodoros = pomodoros.filter(p => p.date.startsWith(year))
    const grouped = {}
    yearPomodoros.forEach(p => {
      if (!grouped[p.date]) grouped[p.date] = { date: p.date, count: 0 }
      grouped[p.date].count++
    })
    return Object.values(grouped)
  },

  getSetting: async (key) => {
    const store = getStore()
    if (!store.settings) store.settings = {}
    if (store.settings[key] !== undefined) {
      return JSON.parse(store.settings[key])
    }
    // 默认设置
    const defaults = {
      work_duration: 25,
      short_break_duration: 5,
      long_break_duration: 15,
      long_break_interval: 4,
      notification_enabled: true,
      sound_enabled: true,
      auto_start_break: true,
      auto_start_work: false
    }
    return defaults[key] !== undefined ? defaults[key] : null
  },

  setSetting: async (key, value) => {
    const store = getStore()
    if (!store.settings) store.settings = {}
    store.settings[key] = JSON.stringify(value)
    setStore(store)
    return { key, value }
  },

  sendNotification: (data) => console.log('mock: notification', data),
  playSound: (name) => console.log('mock: playSound', name),
  onPlaySound: (callback) => {}
}

// 如果不在 Electron 环境中，注入 mock
if (!window.electronAPI) {
  window.electronAPI = mockAPI
  console.log('[Mock] electronAPI 已注入（开发模式）')
}
