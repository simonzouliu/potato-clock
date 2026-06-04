const { Tray, Menu, app } = require('electron')
const path = require('path')

function getIconPath() {
  // 开发环境：从 src/assets/icons 获取
  // 生产环境：从 dist 获取（或使用内置默认）
  const isDev = process.env.NODE_ENV === 'development'

  if (isDev) {
    const devPath = path.join(__dirname, '..', 'src', 'assets', 'icons', 'tomato.png')
    const fs = require('fs')
    if (fs.existsSync(devPath)) return devPath
  }

  // 生产环境路径
  const prodPath = path.join(process.resourcesPath, 'icons', 'tomato.png')
  const fs = require('fs')
  if (fs.existsSync(prodPath)) return prodPath

  // 回退到开发路径
  return path.join(__dirname, '..', 'src', 'assets', 'icons', 'tomato.png')
}

function createTray(mainWindow) {
  const iconPath = getIconPath()
  let tray

  try {
    tray = new Tray(iconPath)
  } catch (e) {
    // 如果图标加载失败，创建一个 16x16 的空 NativeImage
    const { nativeImage } = require('electron')
    const emptyImage = nativeImage.createEmpty()
    tray = new Tray(emptyImage)
  }

  tray.setToolTip('🍅 小番茄专注时钟')

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示主窗口',
      click: () => {
        mainWindow.show()
        mainWindow.focus()
      }
    },
    { type: 'separator' },
    {
      label: '退出',
      click: () => {
        app.isQuitting = true
        app.quit()
      }
    }
  ])

  tray.setContextMenu(contextMenu)

  tray.on('double-click', () => {
    mainWindow.show()
    mainWindow.focus()
  })

  return tray
}

module.exports = { createTray }
