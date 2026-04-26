<template>
  <div class="app">
    <!-- 头部组件 -->
    <Header
      :currentUser="userStore.currentUser"
      @search="handleSearch"
      @openLoginModal="handleOpenLogin"
      @openRegisterModal="handleOpenRegister"
      @showFavorites="handleShowFavorites"
      @showWatchHistory="handleShowWatchHistory"
      @showDramaCalendar="uiStore.openCalendarModal"
      @logout="handleLogout"
    />

    <!-- 路由视图 -->
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore, useUIStore } from './src/store'
import Header from './src/components/Header.vue'

// Router
const router = useRouter()

// Store
const userStore = useUserStore()
const uiStore = useUIStore()

// 方法
const handleSearch = () => {
  // 搜索逻辑已在 Home 组件中处理
}

const handleOpenLogin = () => {
  router.push({ name: 'Login' })
}

const handleOpenRegister = () => {
  router.push({ name: 'Register' })
}

const handleShowFavorites = () => {
  if (!userStore.isLoggedIn) {
    router.push({ name: 'Login' })
    return
  }
  router.push({ name: 'Profile' })
}

const handleShowWatchHistory = () => {
  if (!userStore.isLoggedIn) {
    router.push({ name: 'Login' })
    return
  }
  router.push({ name: 'Profile' })
}

const handleLogout = () => {
  userStore.logout()
  router.push({ name: 'Home' })
  alert('已退出登录')
}

// 生命周期
onMounted(() => {
  uiStore.initTheme()
})
</script>

<style>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
  color: #333;
  background: #f5f5f5;
  transition: background-color 0.3s ease, color 0.3s ease;
}

body.dark {
  background: #1a1a1a;
  color: #e0e0e0;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 路由切换动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 通用样式 */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  font-weight: 500;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.btn-secondary {
  background: #f0f0f0;
  color: #333;
  border: 1px solid #ddd;
}

.btn-secondary:hover {
  background: #e0e0e0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .container {
    padding: 0 10px;
  }
}
</style>