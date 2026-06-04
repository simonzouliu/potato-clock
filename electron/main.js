const { app, BrowserWindow, ipcMain, Notification } = require('electron')
const path = require('path')
const { initDatabase, getDatabase, saveDatabase } = require('./database')
const { createTray } = require('./tray')

let mainWindow = null
let tray = null

// 开发服务器的端口，默认 5173
const DEV_SERVER_PORT = process.env.VITE_PORT || 5173

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 600,
    resizable: false,
    frame: false,
    transparent: false,
    backgroundColor: '#FFF5F0',
    center: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  // 开发环境加载 dev server，生产环境加载打包文件
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL(`http://localhost:${DEV_SERVER_PORT}`)
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'))
  }

  // 窗口准备好后再显示，避免白屏闪烁
  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.on('close', (e) => {
    if (app.isQuitting) return
    e.preventDefault()
    mainWindow.hide()
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

// IPC: 窗口控制
ipcMain.on('window-minimize', () => {
  if (mainWindow) mainWindow.minimize()
})

ipcMain.on('window-close', () => {
  if (mainWindow) {
    mainWindow.hide()
  }
})

ipcMain.on('window-show', () => {
  if (mainWindow) {
    mainWindow.show()
    mainWindow.focus()
  }
})

// IPC: 数据库操作
ipcMain.handle('db-insert-pomodoro', (event, data) => {
  const db = getDatabase()
  db.run(
    'INSERT INTO pomodoros (date, start_time, end_time, duration, type) VALUES (?, ?, ?, ?, ?)',
    [data.date, data.start_time, data.end_time, data.duration, data.type]
  )
  saveDatabase()
  return { success: true }
})

ipcMain.handle('db-get-daily-stats', (event, date) => {
  const db = getDatabase()
  const result = db.exec(
    'SELECT COUNT(*) as count, SUM(duration) as total_duration FROM pomodoros WHERE date = ?',
    [date]
  )
  if (result.length > 0 && result[0].values.length > 0) {
    return {
      count: result[0].values[0][0] || 0,
      total_duration: result[0].values[0][1] || 0
    }
  }
  return { count: 0, total_duration: 0 }
})

ipcMain.handle('db-get-range-stats', (event, startDate, endDate) => {
  const db = getDatabase()
  const result = db.exec(
    'SELECT date, COUNT(*) as count, SUM(duration) as total_duration FROM pomodoros WHERE date BETWEEN ? AND ? GROUP BY date ORDER BY date',
    [startDate, endDate]
  )
  if (result.length > 0) {
    const columns = result[0].columns
    return result[0].values.map(row => ({
      date: row[0],
      count: row[1],
      total_duration: row[2] || 0
    }))
  }
  return []
})

ipcMain.handle('db-get-streak', () => {
  const db = getDatabase()
  const result = db.exec('SELECT DISTINCT date FROM pomodoros ORDER BY date DESC')
  const dates = result.length > 0 ? result[0].values.map(r => r[0]) : []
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
})

ipcMain.handle('db-get-year-heatmap', (event, year) => {
  const db = getDatabase()
  const result = db.exec(
    'SELECT date, COUNT(*) as count FROM pomodoros WHERE date LIKE ? GROUP BY date ORDER BY date',
    [`${year}%`]
  )
  if (result.length > 0) {
    return result[0].values.map(row => ({
      date: row[0],
      count: row[1]
    }))
  }
  return []
})

// IPC: 设置操作
ipcMain.handle('db-get-setting', (event, key) => {
  const db = getDatabase()
  const result = db.exec('SELECT value FROM settings WHERE key = ?', [key])
  if (result.length > 0 && result[0].values.length > 0) {
    return JSON.parse(result[0].values[0][0])
  }
  return null
})

ipcMain.handle('db-set-setting', (event, key, value) => {
  const db = getDatabase()
  db.run(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    [key, JSON.stringify(value)]
  )
  saveDatabase()
  return { success: true }
})

// IPC: 通知
ipcMain.on('send-notification', (event, data) => {
  if (Notification.isSupported()) {
    const notification = new Notification({
      title: data.title,
      body: data.body,
      silent: false
    })
    notification.show()
  }
})

// IPC: 播放提示音（通过渲染进程）
ipcMain.on('play-sound', (event, soundName) => {
  if (mainWindow) {
    mainWindow.webContents.send('play-sound-renderer', soundName)
  }
})

// 应用启动
app.whenReady().then(async () => {
  await initDatabase()
  createWindow()
  tray = createTray(mainWindow)

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    } else {
      mainWindow.show()
      mainWindow.focus()
    }
  })
})

app.on('window-all-closed', () => {
  // 不退出，保持托盘运行
})

app.on('before-quit', () => {
  app.isQuitting = true
  // 退出前保存数据库
  saveDatabase()
})
