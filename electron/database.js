const initSqlJs = require('sql.js')
const path = require('path')
const fs = require('fs')
const { app } = require('electron')

let db = null
let dbPath = null

async function initDatabase() {
  const userDataPath = app.getPath('userData')
  dbPath = path.join(userDataPath, 'potato-clock.db')

  const SQL = await initSqlJs()

  // 如果数据库文件存在，加载它
  if (fs.existsSync(dbPath)) {
    const fileBuffer = fs.readFileSync(dbPath)
    db = new SQL.Database(fileBuffer)
  } else {
    db = new SQL.Database()
  }

  // 创建番茄记录表
  db.run(`
    CREATE TABLE IF NOT EXISTS pomodoros (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      start_time TEXT NOT NULL,
      end_time TEXT NOT NULL,
      duration INTEGER NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('work', 'short_break', 'long_break')),
      created_at TEXT DEFAULT (datetime('now', 'localtime'))
    )
  `)

  // 创建设置表
  db.run(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT DEFAULT (datetime('now', 'localtime'))
    )
  `)

  // 插入默认设置
  const defaultSettings = {
    work_duration: 25,
    short_break_duration: 5,
    long_break_duration: 15,
    long_break_interval: 4,
    notification_enabled: true,
    sound_enabled: true,
    auto_start_break: true,
    auto_start_work: false
  }

  for (const [key, value] of Object.entries(defaultSettings)) {
    const existing = db.exec('SELECT key FROM settings WHERE key = ?', [key])
    if (existing.length === 0 || existing[0].values.length === 0) {
      db.run('INSERT INTO settings (key, value) VALUES (?, ?)', [key, JSON.stringify(value)])
    }
  }

  saveDatabase()
}

function saveDatabase() {
  if (!db || !dbPath) return
  try {
    const data = db.export()
    const buffer = Buffer.from(data)
    fs.writeFileSync(dbPath, buffer)
  } catch (e) {
    console.error('保存数据库失败:', e)
  }
}

function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.')
  }
  return db
}

module.exports = { initDatabase, getDatabase, saveDatabase }
