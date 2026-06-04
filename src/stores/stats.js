import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useStatsStore = defineStore('stats', () => {
  const dailyStats = ref({ count: 0, total_duration: 0 })
  const rangeStats = ref([])
  const streak = ref(0)
  const heatmap = ref([])

  async function loadDailyStats(date) {
    try {
      const result = await window.electronAPI?.getDailyStats(date || new Date().toISOString().split('T')[0])
      if (result) {
        dailyStats.value = {
          count: result.count || 0,
          total_duration: result.total_duration || 0
        }
      }
    } catch (e) {
      console.error('加载日统计失败:', e)
    }
  }

  async function loadRangeStats(startDate, endDate) {
    try {
      const result = await window.electronAPI?.getRangeStats(startDate, endDate)
      rangeStats.value = result || []
    } catch (e) {
      console.error('加载范围统计失败:', e)
    }
  }

  async function loadStreak() {
    try {
      const result = await window.electronAPI?.getStreak()
      streak.value = result || 0
    } catch (e) {
      console.error('加载连续天数失败:', e)
    }
  }

  async function loadYearHeatmap(year) {
    try {
      const result = await window.electronAPI?.getYearHeatmap(year || new Date().getFullYear())
      heatmap.value = result || []
    } catch (e) {
      console.error('加载热力图失败:', e)
    }
  }

  return {
    dailyStats,
    rangeStats,
    streak,
    heatmap,
    loadDailyStats,
    loadRangeStats,
    loadStreak,
    loadYearHeatmap
  }
})
