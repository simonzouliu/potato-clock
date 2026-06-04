<template>
  <nav class="nav-bar flex items-center justify-around py-3 bg-white/60 border-t border-border">
    <router-link
      to="/"
      class="nav-item flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-all duration-200"
      :class="{ 'bg-work/20 text-accent': isActive('/') }"
    >
      <span class="text-lg">🍅</span>
      <span class="text-xs">专注</span>
    </router-link>
    <router-link
      to="/stats"
      class="nav-item flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-all duration-200"
      :class="{ 'bg-short-break/40 text-text': isActive('/stats') }"
    >
      <span class="text-lg">📊</span>
      <span class="text-xs">统计</span>
    </router-link>
    <router-link
      to="/settings"
      class="nav-item flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-all duration-200"
      :class="{ 'bg-long-break/40 text-text': isActive('/settings') }"
    >
      <span class="text-lg">⚙️</span>
      <span class="text-xs">设置</span>
    </router-link>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

function isActive(path) {
  return route.path === path
}
</script>

<style scoped>
.nav-item {
  text-decoration: none;
  color: var(--color-text-muted);
}
.nav-item:hover {
  background-color: rgba(255, 140, 105, 0.1);
}
</style>
