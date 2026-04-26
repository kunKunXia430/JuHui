<template>
  <div class="drama-detail">
    <div class="detail-header">
      <button class="back-btn" @click="router.back()">
        ← 返回
      </button>
      <h1 class="drama-title">{{ drama?.title || '加载中...' }}</h1>
    </div>

    <div v-if="drama" class="detail-content">
      <div class="main-info">
        <div class="poster-container">
          <img :src="drama.poster_url" :alt="drama.title" class="poster">

        </div>

        <div class="info-card">
          <div class="info-row">
            <span class="label">类型：</span>
            <span class="value">{{ drama.genre.join(' / ') }}</span>
          </div>
          <div class="info-row">
            <span class="label">平台：</span>
            <span class="value">{{ Array.isArray(drama.platform) ? drama.platform.join(' / ') : drama.platform }}</span>
          </div>
          <div class="info-row">
            <span class="label">评分：</span>
            <span class="value rating">{{ drama.rating }} 分</span>
          </div>
          <div class="info-row">
            <span class="label">状态：</span>
            <span class="value">{{ drama.is_ongoing ? '更新中' : '已完结' }}</span>
          </div>
          <div class="info-row">
            <span class="label">更新时间：</span>
            <span class="value">{{ getUpdateDays(drama.update_days) }}</span>
          </div>
          <div class="info-row">
            <span class="label">集数：</span>
            <span class="value">{{ drama.total_episodes }} 集</span>
          </div>
          <div class="info-row">
            <span class="label">主演：</span>
            <span class="value">
              <span 
                v-for="(actor, index) in drama.actors" 
                :key="index"
                class="actor-tag"
                @click="handleShowActor(actor)"
              >
                {{ actor }}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div class="synopsis-section">
        <h2 class="section-title">剧情简介</h2>
        <p class="synopsis">{{ drama.synopsis }}</p>
      </div>

      <div class="actions-section">
        <button 
          class="action-btn large favorite-btn" 
          :class="{ active: isFavorite }"
          @click="handleToggleFavorite"
        >
          {{ isFavorite ? '❤️ 已收藏' : '🤍 收藏' }}
        </button>
        <button 
          class="action-btn large watchlist-btn" 
          :class="{ active: isInWatchlist }"
          @click="handleToggleWatchlist"
        >
          {{ isInWatchlist ? '📺 已追更' : '➕ 追更' }}
        </button>
        <button class="action-btn large" @click="handleOpenRatingModal">
          ⭐ 评分
        </button>
        <button class="action-btn large" @click="handleOpenNoteModal">
          📝 笔记
        </button>
        <button class="action-btn large" @click="handleOpenShareModal">
          🔗 分享
        </button>
        <button class="action-btn large" @click="handleOpenDiscussModal">
          💬 讨论
        </button>
      </div>
    </div>

    <div v-else class="loading">
      <div class="loading-spinner"></div>
      <p>加载中...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore, useDramaStore, useUIStore } from '../store'
import { dramas } from '../data/drama.js'

// Router
const route = useRoute()
const router = useRouter()

// Store
const userStore = useUserStore()
const dramaStore = useDramaStore()
const uiStore = useUIStore()

// 响应式状态
const drama = ref(null)
const currentRating = ref(3)
const ratingComment = ref('')
const noteContent = ref('')
const discussContent = ref('')

// 计算属性
const isFavorite = computed(() => {
  return drama.value ? dramaStore.isFavorite(drama.value.id) : false
})

const isInWatchlist = computed(() => {
  return drama.value ? dramaStore.isInWatchlist(drama.value.id) : false
})

// 方法
const getDramaById = (id) => {
  return dramas.find(d => d.id === id)
}

const getUpdateDays = (days) => {
  if (!days || !Array.isArray(days)) return '未知'
  
  const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return days.map(day => dayNames[day]).join('、')
}

const handleToggleFavorite = () => {
  if (!drama.value) return
  dramaStore.toggleFavorite(drama.value.id)
}

const handleToggleWatchlist = () => {
  if (!drama.value) return
  dramaStore.toggleWatchlist(drama.value.id)
}

const handleShowActor = (actor) => {
  uiStore.openActorModal(actor)
}

const handleOpenRatingModal = () => {
  if (!userStore.isLoggedIn) {
    router.push({ name: 'Login' })
    return
  }
  if (!drama.value) return
  currentRating.value = 3
  ratingComment.value = ''
  uiStore.openRatingModal()
}

const handleOpenNoteModal = () => {
  if (!userStore.isLoggedIn) {
    router.push({ name: 'Login' })
    return
  }
  if (!drama.value) return
  noteContent.value = dramaStore.getNote(userStore.currentUser.phone, drama.value.id)
  uiStore.openNoteModal()
}

const handleOpenShareModal = () => {
  uiStore.openShareModal()
}

const handleOpenDiscussModal = () => {
  if (!userStore.isLoggedIn) {
    router.push({ name: 'Login' })
    return
  }
  if (!drama.value) return
  discussContent.value = ''
  uiStore.openDiscussModal()
}

// 生命周期
onMounted(() => {
  const { id } = route.params
  drama.value = getDramaById(id)
  
  if (!drama.value) {
    router.replace('/')
    return
  }
  
  // 添加到观看历史
  const phone = userStore.currentUser?.phone || 'guest'
  dramaStore.addToWatchHistory(drama.value.id, phone)
  
  // 设置页面标题
  document.title = `${drama.value.title} - 剧集详情`
})

// 监听路由变化
watch(() => route.params, (newParams) => {
  const { id } = newParams
  drama.value = getDramaById(id)
  
  if (!drama.value) {
    router.replace('/')
    return
  }
  
  // 添加到观看历史
  const phone = userStore.currentUser?.phone || 'guest'
  dramaStore.addToWatchHistory(drama.value.id, phone)
  
  // 设置页面标题
  document.title = `${drama.value.title} - 剧集详情`
}, { deep: true })
</script>

<style scoped>
.drama-detail {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.detail-header {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.back-btn {
  background: none;
  border: 1px solid #ddd;
  padding: 8px 16px;
  border-radius: 4px;
  margin-right: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background: #f5f5f5;
  border-color: #ccc;
}

.drama-title {
  font-size: 28px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.detail-content {
  margin-top: 30px;
}

.main-info {
  display: flex;
  gap: 30px;
  margin-bottom: 40px;
}

.poster-container {
  position: relative;
  flex-shrink: 0;
}

.poster {
  width: 200px;
  height: 280px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.poster-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  padding: 20px;
  border-radius: 0 0 8px 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.action-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  font-weight: 500;
}

.favorite-btn {
  background: #f8f9fa;
  color: #333;
  border: 1px solid #ddd;
}

.favorite-btn.active {
  background: #ffebee;
  color: #c62828;
  border-color: #ffcdd2;
}

.watchlist-btn {
  background: #f8f9fa;
  color: #333;
  border: 1px solid #ddd;
}

.watchlist-btn.active {
  background: #fff3e0;
  color: #ef6c00;
  border-color: #ffcc80;
}

.info-card {
  flex: 1;
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
}

.info-row {
  margin-bottom: 15px;
  display: flex;
  align-items: flex-start;
}

.label {
  font-weight: 600;
  color: #666;
  min-width: 80px;
  flex-shrink: 0;
}

.value {
  color: #333;
  flex: 1;
}

.rating {
  color: #ff6b6b;
  font-weight: 600;
}

.actor-tag {
  display: inline-block;
  background: #e8f0fe;
  color: #1976d2;
  padding: 4px 12px;
  border-radius: 16px;
  margin-right: 8px;
  margin-bottom: 8px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.actor-tag:hover {
  background: #bbdefb;
}

.synopsis-section {
  margin-bottom: 40px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 15px;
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

.synopsis {
  line-height: 1.6;
  color: #333;
  text-align: justify;
}

.actions-section {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.action-btn.large {
  padding: 12px 24px;
  font-size: 16px;
  min-width: 120px;
  justify-content: center;
  display: flex;
  align-items: center;
  gap: 8px;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 0;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .drama-detail {
    padding: 10px;
  }
  
  .detail-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .back-btn {
    margin-right: 0;
  }
  
  .main-info {
    flex-direction: column;
  }
  
  .poster {
    width: 100%;
    max-width: 200px;
    margin: 0 auto;
  }
  
  .actions-section {
    justify-content: center;
  }
}
</style>