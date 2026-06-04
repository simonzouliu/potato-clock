<template>
  <div class="app-container h-screen flex flex-col bg-bg-warm">
    <!-- 自定义标题栏 -->
    <div class="title-bar flex items-center justify-between px-4 py-2 bg-white/50 select-none">
      <div class="flex items-center gap-2">
        <span class="text-xl">🍅</span>
        <span class="text-sm font-medium text-text">小番茄专注时钟</span>
      </div>
      <div class="flex items-center gap-1">
        <button
          class="w-6 h-6 rounded-full bg-short-break/50 hover:bg-short-break text-text-light text-xs flex items-center justify-center"
          @click="minimize"
        >
          ─
        </button>
        <button
          class="w-6 h-6 rounded-full bg-accent/50 hover:bg-accent text-white text-xs flex items-center justify-center"
          @click="closeWindow"
        >
          ✕
        </button>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="flex-1 overflow-y-auto">
      <router-view />
    </div>

    <!-- 底部导航 -->
    <NavBar />
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'

function minimize() {
  window.electronAPI?.minimizeWindow()
}

function closeWindow() {
  window.electronAPI?.closeWindow()
}
</script>

<style scoped>
.title-bar {
  -webkit-app-region: drag;
}
.title-bar button {
  -webkit-app-region: no-drag;
}
</style>
