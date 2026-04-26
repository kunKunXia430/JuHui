<template>
  <header>
    <div class="header-content">
      <h1 @click="navigateToHome">🎬 追剧助手 <span>- 找到你想看的剧</span></h1>
      <div class="header-actions">
        <div class="search-box" :class="{ 'has-value': searchQuery }">
          <input 
            type="text" 
            :value="searchQuery"
            @input="updateSearchQuery"
            placeholder="搜索剧名、明星、类型...（如：胡歌、悬疑、腾讯）"
          >
          <button class="clear-btn" @click="clearSearch">×</button>
        </div>
        <div class="user-actions">
          <button class="user-btn" id="themeToggle" @click="uiStore.toggleTheme">{{ uiStore.isDarkMode ? '☀️' : '🌙' }}</button>
          <button v-if="!currentUser" class="user-btn" id="loginBtn" @click="navigateToLogin">登录</button>
          <button v-if="!currentUser" class="user-btn" id="registerBtn" @click="navigateToRegister">注册</button>
          <div v-else class="user-menu-container">
            <button class="user-btn" id="userMenuBtn" @click="toggleUserMenu">
              <span id="userPhone">{{ currentUser.phone }}</span>
              <span>▼</span>
            </button>
            <div class="user-menu" v-show="userMenuVisible">
              <a href="javascript:void(0)" @click="navigateToProfile">我的收藏</a>
              <a href="javascript:void(0)" @click="navigateToProfile">观看历史</a>
              <a href="javascript:void(0)" @click="showDramaCalendar">剧集日历</a>
              <a href="javascript:void(0)" @click="handleLogout">退出登录</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUIStore, useUserStore } from '../store'
import type { User } from '../types'

const router = useRouter()

const uiStore = useUIStore()
const userStore = useUserStore()

interface Props {
  searchQuery?: string
  currentUser?: User | null
}

const props = withDefaults(defineProps<Props>(), {
  searchQuery: '',
  currentUser: null
})

const emit = defineEmits<{
  (e: 'update:searchQuery', value: string): void
  (e: 'search'): void
}>()

const userMenuVisible = ref(false)

const navigateToHome = (): void => {
  router.push({ name: 'Home' })
}

const navigateToLogin = (): void => {
  router.push({ name: 'Login' })
}

const navigateToRegister = (): void => {
  router.push({ name: 'Register' })
}

const navigateToProfile = (): void => {
  userMenuVisible.value = false
  router.push({ name: 'Profile' })
}

const updateSearchQuery = (event: Event): void => {
  const target = event.target as HTMLInputElement
  const value = target.value
  uiStore.setSearchQuery(value)
  emit('update:searchQuery', value)
  emit('search')
}

const clearSearch = (): void => {
  uiStore.clearSearch()
  emit('update:searchQuery', '')
  emit('search')
}

const toggleUserMenu = (): void => {
  userMenuVisible.value = !userMenuVisible.value
}

const showDramaCalendar = (): void => {
  userMenuVisible.value = false
  uiStore.openCalendarModal()
}

const handleLogout = (): void => {
  userMenuVisible.value = false
  userStore.logout()
  router.push({ name: 'Home' })
  alert('已退出登录')
}
</script>

<style scoped>
header {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

body.dark header {
  background: #2a2a2a;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-content h1 {
  font-size: 24px;
  font-weight: 700;
  color: #667eea;
  margin: 0;
  cursor: pointer;
  transition: color 0.3s ease;
}

.header-content h1 span {
  font-size: 14px;
  font-weight: 400;
  color: #999;
  margin-left: 10px;
}

body.dark .header-content h1 {
  color: #8a96eb;
}

body.dark .header-content h1 span {
  color: #666;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-box {
  position: relative;
  flex: 0 1 400px;
}

.search-box input {
  width: 100%;
  padding: 10px 40px 10px 15px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 14px;
  transition: all 0.3s ease;
  background: #f5f5f5;
}

body.dark .search-box input {
  background: #3a3a3a;
  border-color: #555;
  color: #e0e0e0;
}

.search-box input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-box.has-value .clear-btn {
  display: block;
}

.clear-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #999;
  display: none;
  transition: color 0.3s ease;
}

.clear-btn:hover {
  color: #666;
}

body.dark .clear-btn {
  color: #666;
}

body.dark .clear-btn:hover {
  color: #999;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-btn {
  background: none;
  border: 1px solid #ddd;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #333;
}

body.dark .user-btn {
  border-color: #555;
  color: #e0e0e0;
}

.user-btn:hover {
  background: #f0f0f0;
}

body.dark .user-btn:hover {
  background: #3a3a3a;
}

.user-menu-container {
  position: relative;
}

#userMenuBtn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  border: 1px solid #667eea;
  color: #667eea;
  background: white;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
}

body.dark #userMenuBtn {
  background: #2a2a2a;
  border-color: #8a96eb;
  color: #8a96eb;
}

#userMenuBtn:hover {
  background: #667eea;
  color: white;
}

body.dark #userMenuBtn:hover {
  background: #8a96eb;
  color: white;
}

.user-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  margin-top: 10px;
  min-width: 150px;
  z-index: 1001;
  transition: all 0.3s ease;
}

body.dark .user-menu {
  background: #2a2a2a;
  border-color: #555;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.user-menu a {
  display: block;
  padding: 10px 15px;
  text-decoration: none;
  color: #333;
  font-size: 14px;
  transition: all 0.3s ease;
}

body.dark .user-menu a {
  color: #e0e0e0;
}

.user-menu a:hover {
  background: #f5f5f5;
  color: #667eea;
}

body.dark .user-menu a:hover {
  background: #3a3a3a;
  color: #8a96eb;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 10px;
    padding: 10px;
  }
  
  .header-content h1 {
    font-size: 20px;
  }
  
  .search-box {
    flex: 1 1 100%;
  }
  
  .header-actions {
    width: 100%;
    justify-content: space-between;
  }
  
  .user-actions {
    gap: 5px;
  }
  
  .user-btn {
    padding: 6px 12px;
    font-size: 12px;
  }
}
</style>
