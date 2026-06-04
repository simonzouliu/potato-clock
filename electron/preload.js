const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  // 窗口控制
  minimizeWindow: () => ipcRenderer.send('window-minimize'),
  closeWindow: () => ipcRenderer.send('window-close'),
  showWindow: () => ipcRenderer.send('window-show'),

  // 数据库操作
  insertPomodoro: (data) => ipcRenderer.invoke('db-insert-pomodoro', data),
  getDailyStats: (date) => ipcRenderer.invoke('db-get-daily-stats', date),
  getRangeStats: (startDate, endDate) => ipcRenderer.invoke('db-get-range-stats', startDate, endDate),
  getStreak: () => ipcRenderer.invoke('db-get-streak'),
  getYearHeatmap: (year) => ipcRenderer.invoke('db-get-year-heatmap', year),

  // 设置
  getSetting: (key) => ipcRenderer.invoke('db-get-setting', key),
  setSetting: (key, value) => ipcRenderer.invoke('db-set-setting', key, value),

  // 通知
  sendNotification: (data) => ipcRenderer.send('send-notification', data),
  playSound: (soundName) => ipcRenderer.send('play-sound', soundName),

  // 事件监听
  onPlaySound: (callback) => ipcRenderer.on('play-sound-renderer', (event, data) => callback(data))
})
