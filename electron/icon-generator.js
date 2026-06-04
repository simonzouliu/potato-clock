// 生成番茄图标的 PNG 数据 (16x16 for tray, 256x256 for app icon)
// 这是一个简单的占位图标，生产环境应使用专业设计图标

const { createCanvas } = require('canvas')

function generateIcon(size) {
  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext('2d')

  // 圆形背景
  const gradient = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2)
  gradient.addColorStop(0, '#FF6B6B')
  gradient.addColorStop(1, '#FF8C69')
  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(size/2, size/2, size/2 - 2, 0, Math.PI * 2)
  ctx.fill()

  return canvas.toBuffer('image/png')
}

module.exports = { generateIcon }
