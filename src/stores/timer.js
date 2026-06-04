import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useTimerStore = defineStore('timer', () => {
  // 计时器状态
  const status = ref('idle') // idle, working, short_break, long_break
  const timeRemaining = ref(25 * 60) // 秒
  const totalTime = ref(25 * 60)
  const isRunning = ref(false)
  const currentPomodoroCount = ref(0) // 当前连续工作番茄数
  let timerInterval = null

  // 设置（从 settings store 同步）
  const workDuration = ref(25)
  const shortBreakDuration = ref(5)
  const longBreakDuration = ref(15)
  const longBreakInterval = ref(4)

  // 状态标签
  const statusLabel = computed(() => {
    const labels = {
      idle: '准备开始',
      working: '专注工作中',
      short_break: '短休息',
      long_break: '长休息'
    }
    return labels[status.value]
  })

  // 状态对应颜色
  const statusColor = computed(() => {
    const colors = {
      idle: '#A1887F',
      working: '#FF8C69',
      short_break: '#A8E6CF',
      long_break: '#B8D4E3'
    }
    return colors[status.value]
  })

  // 进度百分比
  const progress = computed(() => {
    if (totalTime.value === 0) return 0
    return 1 - timeRemaining.value / totalTime.value
  })

  // 格式化时间
  const formattedTime = computed(() => {
    const minutes = Math.floor(timeRemaining.value / 60)
    const seconds = timeRemaining.value % 60
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  })

  // 开始/继续
  function start() {
    if (status.value === 'idle') {
      status.value = 'working'
      totalTime.value = workDuration.value * 60
      timeRemaining.value = totalTime.value
    }
    isRunning.value = true
    startInterval()
  }

  // 暂停
  function pause() {
    isRunning.value = false
    clearInterval(timerInterval)
    timerInterval = null
  }

  // 重置
  function reset() {
    pause()
    status.value = 'idle'
    currentPomodoroCount.value = 0
    totalTime.value = workDuration.value * 60
    timeRemaining.value = totalTime.value
  }

  // 跳过当前阶段
  function skip() {
    pause()
    transitionToNext()
  }

  // 状态转换
  function transitionToNext() {
    if (status.value === 'working') {
      // 完成一个番茄
      currentPomodoroCount.value++
      recordPomodoro()

      if (currentPomodoroCount.value >= longBreakInterval.value) {
        status.value = 'long_break'
        totalTime.value = longBreakDuration.value * 60
        currentPomodoroCount.value = 0
      } else {
        status.value = 'short_break'
        totalTime.value = shortBreakDuration.value * 60
      }
    } else if (status.value === 'short_break' || status.value === 'long_break') {
      status.value = 'working'
      totalTime.value = workDuration.value * 60
    } else {
      status.value = 'working'
      totalTime.value = workDuration.value * 60
    }

    timeRemaining.value = totalTime.value
    isRunning.value = true
    startInterval()

    // 发送通知
    sendNotification()
  }

  function startInterval() {
    if (timerInterval) clearInterval(timerInterval)
    timerInterval = setInterval(() => {
      if (timeRemaining.value > 0) {
        timeRemaining.value--
      } else {
        pause()
        transitionToNext()
      }
    }, 1000)
  }

  // 记录番茄数据
  async function recordPomodoro() {
    const now = new Date()
    const date = now.toISOString().split('T')[0]
    const startTime = new Date(now.getTime() - workDuration.value * 60 * 1000).toISOString()
    const endTime = now.toISOString()

    try {
      await window.electronAPI?.insertPomodoro({
        date,
        start_time: startTime,
        end_time: endTime,
        duration: workDuration.value,
        type: 'work'
      })
    } catch (e) {
      console.error('记录番茄失败:', e)
    }
  }

  // 发送通知
  function sendNotification() {
    try {
      const messages = {
        short_break: { title: '🍅 专注完成！', body: '休息一下吧，你值得的~' },
        long_break: { title: '🎉 太棒了！', body: '完成一组番茄，好好休息一下~' },
        working: { title: '⏰ 休息结束！', body: '继续加油，新的番茄开始啦~' }
      }
      const msg = messages[status.value]
      if (msg) {
        window.electronAPI?.sendNotification(msg)
        window.electronAPI?.playSound('notification.mp3')
      }
    } catch (e) {
      console.error('发送通知失败:', e)
    }
  }

  // 更新设置
  function updateSettings(settings) {
    workDuration.value = settings.work_duration
    shortBreakDuration.value = settings.short_break_duration
    longBreakDuration.value = settings.long_break_duration
    longBreakInterval.value = settings.long_break_interval

    // 如果处于空闲状态，更新时间
    if (status.value === 'idle') {
      totalTime.value = workDuration.value * 60
      timeRemaining.value = totalTime.value
    }
  }

  return {
    status,
    timeRemaining,
    totalTime,
    isRunning,
    currentPomodoroCount,
    workDuration,
    shortBreakDuration,
    longBreakDuration,
    longBreakInterval,
    statusLabel,
    statusColor,
    progress,
    formattedTime,
    start,
    pause,
    reset,
    skip,
    updateSettings
  }
})
