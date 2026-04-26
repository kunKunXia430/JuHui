<template>
  <div class="profile">
    <div class="profile-header">
      <h1 class="profile-title">个人中心</h1>
      <div class="user-info">
        <div class="avatar">
          <span class="avatar-letter">{{ userInitial }}</span>
        </div>
        <div class="user-details">
          <h2 class="username">{{ currentUser?.phone || '用户' }}</h2>
          <p class="user-phone">{{ currentUser?.phone }}</p>
        </div>
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </div>
    </div>

    <div class="profile-content">
      <div class="section">
        <h3 class="section-title">我的收藏</h3>
        <div v-if="favoriteDramas.length > 0" class="drama-grid">
          <DramaCard 
            v-for="drama in favoriteDramas" 
            :key="drama.id"
            :drama="drama"
            @select="handleSelectDrama"
          />
        </div>
        <div v-else class="empty-state">
          <div class="icon">❤️</div>
          <p>还没有收藏任何剧集</p>
          <router-link to="/" class="btn-primary">去浏览</router-link>
        </div>
      </div>

      <div class="section">
        <h3 class="section-title">追更列表</h3>
        <div v-if="watchlistDramas.length > 0" class="drama-grid">
          <DramaCard 
            v-for="drama in watchlistDramas" 
            :key="drama.id"
            :drama="drama"
            @select="handleSelectDrama"
          />
        </div>
        <div v-else class="empty-state">
          <div class="icon">📺</div>
          <p>还没有添加任何追更</p>
          <router-link to="/" class="btn-primary">去浏览</router-link>
        </div>
      </div>

      <div class="section">
        <h3 class="section-title">观看历史</h3>
        <div v-if="watchHistory.length > 0" class="history-list">
          <div 
            v-for="item in watchHistory" 
            :key="item.id"
            class="history-item"
            @click="handleSelectDrama(item.drama)"
          >
            <img :src="item.drama.poster" :alt="item.drama.title" class="history-poster">
            <div class="history-info">
              <h4 class="history-title">{{ item.drama.title }}</h4>
              <p class="history-time">{{ formatTime(item.timestamp) }}</p>
            </div>
            <div class="history-actions">
              <button 
                class="action-icon"
                :class="{ active: dramaStore.isFavorite(item.id) }"
                @click.stop="dramaStore.toggleFavorite(item.id)"
              >
                {{ dramaStore.isFavorite(item.id) ? '❤️' : '🤍' }}
              </button>
              <button 
                class="action-icon"
                :class="{ active: dramaStore.isInWatchlist(item.id) }"
                @click.stop="dramaStore.toggleWatchlist(item.id)"
              >
                {{ dramaStore.isInWatchlist(item.id) ? '📺' : '➕' }}
              </button>
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          <div class="icon">🕐</div>
          <p>还没有观看历史</p>
          <router-link to="/" class="btn-primary">去浏览</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore, useDramaStore } from '../store'
import DramaCard from '../components/DramaCard.vue'
import { dramas } from '../data/drama.js'

// Router
const router = useRouter()

// Store
const userStore = useUserStore()
const dramaStore = useDramaStore()

// 计算属性
const currentUser = computed(() => userStore.currentUser)

const userInitial = computed(() => {
  if (!currentUser.value?.phone) return 'U'
  return currentUser.value.phone.slice(-2).toUpperCase()
})

const favoriteDramas = computed(() => {
  return dramas.filter(drama => dramaStore.isFavorite(drama.id))
})

const watchlistDramas = computed(() => {
  return dramas.filter(drama => dramaStore.isInWatchlist(drama.id))
})

const watchHistory = computed(() => {
  if (!currentUser.value) return []
  return dramaStore.getWatchHistory(currentUser.value.phone).slice(0, 20)
})

// 方法
const handleSelectDrama = (drama) => {
  router.push({ name: 'DramaDetail', params: { id: drama.id } })
}

const handleLogout = () => {
  userStore.logout()
  router.push({ name: 'Login' })
}

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<style scoped>
.profile {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.profile-header {
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.profile-title {
  font-size: 28px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-letter {
  font-size: 32px;
  font-weight: 600;
  color: white;
}

.user-details {
  flex: 1;
}

.username {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0 0 5px 0;
}

.user-phone {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.logout-btn {
  background: none;
  border: 1px solid #ff6b6b;
  color: #ff6b6b;
  padding: 8px 20px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background: #ff6b6b;
  color: white;
}

.profile-content {
  margin-top: 40px;
}

.section {
  margin-bottom: 50px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  position: relative;
  padding-left: 10px;
}

.section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}

.drama-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: #f9f9f9;
  border-radius: 8px;
  margin-top: 20px;
}

.empty-state .icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.empty-state p {
  font-size: 16px;
  color: #666;
  margin-bottom: 20px;
}

.btn-primary {
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 10px 24px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.history-list {
  margin-top: 20px;
}

.history-item {
  display: flex;
  align-items: center;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.history-item:hover {
  background: #f0f0f0;
  transform: translateX(5px);
}

.history-poster {
  width: 80px;
  height: 120px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 15px;
  flex-shrink: 0;
}

.history-info {
  flex: 1;
}

.history-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 5px 0;
}

.history-time {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.history-actions {
  display: flex;
  gap: 10px;
}

.action-icon {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 5px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.action-icon:hover {
  background: rgba(0, 0, 0, 0.1);
}

.action-icon.active {
  transform: scale(1.2);
}

@media (max-width: 768px) {
  .profile {
    padding: 10px;
  }
  
  .user-info {
    flex-direction: column;
    text-align: center;
  }
  
  .drama-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 15px;
  }
  
  .history-item {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
  
  .history-poster {
    margin-right: 0;
  }
}
</style>