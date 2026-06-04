<template>
  <div class="stats-view py-4 px-4 overflow-y-auto">
    <!-- 连续天数 -->
    <div class="bg-white/70 rounded-2xl p-4 mb-3 shadow-sm border border-border text-center">
      <span class="text-3xl">🔥</span>
      <div class="mt-1">
        <span class="text-3xl font-bold text-accent">{{ streak }}</span>
        <span class="text-sm text-text-muted ml-1">天连续专注</span>
      </div>
    </div>

    <!-- 时间范围选择 -->
    <div class="flex items-center justify-center gap-2 mb-3">
      <button
        v-for="range in ['日', '周', '月']"
        :key="range"
        class="px-4 py-1.5 rounded-full text-sm transition-all duration-200"
        :class="selectedRange === range
          ? 'bg-work text-white shadow-md'
          : 'bg-white text-text-muted border border-border hover:bg-bg-warm'"
        @click="changeRange(range)"
      >
        {{ range }}
      </button>
    </div>

    <!-- 图表区域 -->
    <div class="bg-white/70 rounded-2xl p-4 mb-3 shadow-sm border border-border">
      <canvas ref="chartCanvas" height="200"></canvas>
      <p v-if="!chartData.length" class="text-center text-text-muted text-sm py-8">
        还没有专注记录哦，开始第一个番茄吧 🍅
      </p>
    </div>

    <!-- 热力图 -->
    <div class="bg-white/70 rounded-2xl p-4 shadow-sm border border-border">
      <h3 class="text-sm font-medium text-text mb-3">📅 年度专注热力图</h3>
      <div class="heatmap-grid flex flex-wrap gap-[3px] justify-center">
        <div
          v-for="(day, index) in heatmapDays"
          :key="index"
          class="w-[10px] h-[10px] rounded-sm transition-colors duration-200"
          :style="{ backgroundColor: getHeatmapColor(day.count) }"
          :title="`${day.date}: ${day.count}个番茄`"
        ></div>
      </div>
      <div class="flex items-center justify-end gap-1 mt-2">
        <span class="text-[10px] text-text-muted">少</span>
        <div class="w-[10px] h-[10px] rounded-sm" style="background-color: #FFE0D0"></div>
        <div class="w-[10px] h-[10px] rounded-sm" style="background-color: #FFB59A"></div>
        <div class="w-[10px] h-[10px] rounded-sm" style="background-color: #FF8C69"></div>
        <div class="w-[10px] h-[10px] rounded-sm" style="background-color: #FF6B6B"></div>
        <span class="text-[10px] text-text-muted">多</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from 'vue'
import { Chart, registerables } from 'chart.js'

Chart.register(...registerables)

const selectedRange = ref('周')
const chartCanvas = ref(null)
const chartInstance = ref(null)
const chartData = ref([])
const streak = ref(0)
const heatmapDays = ref([])

function getHeatmapColor(count) {
  if (!count) return '#F5F0EB'
  if (count <= 1) return '#FFE0D0'
  if (count <= 3) return '#FFB59A'
  if (count <= 6) return '#FF8C69'
  return '#FF6B6B'
}

async function changeRange(range) {
  selectedRange.value = range
  await loadChartData()
  renderChart()
}

async function loadChartData() {
  const today = new Date()
  let startDate, endDate

  if (selectedRange.value === '日') {
    startDate = today.toISOString().split('T')[0]
    endDate = startDate
  } else if (selectedRange.value === '周') {
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - 6)
    startDate = weekStart.toISOString().split('T')[0]
    endDate = today.toISOString().split('T')[0]
  } else {
    const monthStart = new Date(today)
    monthStart.setDate(today.getDate() - 29)
    startDate = monthStart.toISOString().split('T')[0]
    endDate = today.toISOString().split('T')[0]
  }

  try {
    const result = await window.electronAPI?.getRangeStats(startDate, endDate)
    chartData.value = result || []
  } catch (e) {
    console.error('加载图表数据失败:', e)
    chartData.value = []
  }
}

function renderChart() {
  if (chartInstance.value) {
    chartInstance.value.destroy()
  }

  if (!chartCanvas.value || !chartData.value.length) return

  const labels = chartData.value.map(d => {
    const date = new Date(d.date)
    return `${date.getMonth() + 1}/${date.getDate()}`
  })
  const counts = chartData.value.map(d => d.count)
  const durations = chartData.value.map(d => d.total_duration || 0)

  chartInstance.value = new Chart(chartCanvas.value, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: '番茄数',
          data: counts,
          backgroundColor: '#FF8C69',
          borderRadius: 6,
          barPercentage: 0.6
        },
        {
          label: '专注时长(min)',
          data: durations,
          backgroundColor: '#A8E6CF',
          borderRadius: 6,
          barPercentage: 0.6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#5D4037',
            font: { size: 11 }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: '#A1887F', font: { size: 10 } },
          grid: { display: false }
        },
        y: {
          ticks: { color: '#A1887F', font: { size: 10 } },
          grid: { color: '#FFE0D020' },
          beginAtZero: true
        }
      }
    }
  })
}

onMounted(async () => {
  // 加载连续天数
  try {
    const result = await window.electronAPI?.getStreak()
    streak.value = result || 0
  } catch (e) {
    console.error('加载连续天数失败:', e)
  }

  // 加载图表数据
  await loadChartData()
  await nextTick()
  renderChart()

  // 加载热力图数据
  try {
    const year = new Date().getFullYear()
    const result = await window.electronAPI?.getYearHeatmap(year)
    const heatmapData = result || []

    // 生成全年日期
    const daysInYear = []
    const start = new Date(year, 0, 1)
    const end = new Date(year, 11, 31)
    const dateMap = {}
    heatmapData.forEach(d => { dateMap[d.date] = d.count })

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0]
      daysInYear.push({
        date: dateStr,
        count: dateMap[dateStr] || 0
      })
    }
    heatmapDays.value = daysInYear
  } catch (e) {
    console.error('加载热力图失败:', e)
  }
})
</script>
