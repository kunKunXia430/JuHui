<template>
  <div class="detail-modal" :class="{ active: visible }" @click="close">
    <div class="detail-content" @click.stop>
      <button class="close-btn" @click="close">×</button>
      <div class="detail-header">
        <img :src="drama?.poster_url" :alt="drama?.title" class="detail-poster">
        <div class="detail-main">
          <h2 class="detail-title">{{ drama?.title }}</h2>
          <div class="detail-meta">
            <div class="detail-meta-item"><span>📺</span> {{ formatPlatform(drama?.platform) }}</div>
            <div class="detail-meta-item"><span>⭐</span> {{ drama?.rating }}分</div>
            <div class="detail-meta-item"><span>📅</span> {{ drama?.is_ongoing ? '更新中' : '已完结' }}</div>
            <div class="detail-meta-item"><span>🎬</span> {{ drama?.current_episode }}/{{ drama?.total_episodes }}集</div>
            <div class="detail-meta-item"><span>⏰</span> {{ drama?.episode_length }}分钟/集</div>
          </div>
        </div>
      </div>
      <div class="detail-body">
        <div class="detail-summary">{{ drama?.summary }}</div>
        <div class="detail-tags">
          <span 
            v-for="actor in drama?.actors" 
            :key="actor"
            class="detail-tag actors"
            @click="showActorDetail(actor)"
          >{{ actor }}</span>
          <span 
            v-for="genre in drama?.genre" 
            :key="genre"
            class="detail-tag"
          >{{ genre }}</span>
        </div>
        <div class="calendar-section">
          <h3 class="calendar-title">📅 追剧日历</h3>
          <div class="calendar-info">
            <div class="calendar-item">
              <span class="label">更新规则</span>
              <span class="value">{{ drama?.schedule_text }}</span>
            </div>
            <div class="calendar-item">
              <span class="label">下次更新</span>
              <span class="value">{{ drama?.is_ongoing ? getNextUpdate(drama) : '已完结' }}</span>
            </div>
            <div class="calendar-item">
              <span class="label">最近更新</span>
              <span class="value">{{ drama?.last_updated_at }}</span>
            </div>
          </div>
        </div>
        <div class="action-buttons">
          <button class="action-btn favorite" :class="{ active: isFavorite(drama?.id) }" @click="toggleFavorite">
            <span>{{ isFavorite(drama?.id) ? '♥' : '♡' }}</span>
            <span>{{ isFavorite(drama?.id) ? '已收藏' : '收藏' }}</span>
          </button>
          <button class="action-btn watchlist" :class="{ active: isInWatchlist(drama?.id) }" @click="toggleWatchlist">
            <span>{{ isInWatchlist(drama?.id) ? '🔔' : '🔕' }}</span>
            <span>{{ isInWatchlist(drama?.id) ? '已开启提醒' : '追更提醒' }}</span>
          </button>
          <button class="action-btn rate" @click="openRatingModal">
            <span>⭐</span>
            <span>评分</span>
          </button>
          <button class="action-btn note" @click="openNoteModal">
            <span>📝</span>
            <span>笔记</span>
          </button>
          <button class="action-btn share" @click="openShareModal">
            <span>📤</span>
            <span>分享</span>
          </button>
          <button class="action-btn discuss" @click="openDiscussModal">
            <span>💬</span>
            <span>讨论</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Props
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  drama: {
    type: Object,
    default: null
  },
  favorites: {
    type: Array,
    default: () => []
  },
  watchlist: {
    type: Array,
    default: () => []
  }
})

// Emits
const emit = defineEmits([
  'close',
  'showActorDetail',
  'toggleFavorite',
  'toggleWatchlist',
  'openRatingModal',
  'openNoteModal',
  'openShareModal',
  'openDiscussModal'
])

// 方法
const close = () => {
  emit('close')
}

const showActorDetail = (actor) => {
  emit('showActorDetail', actor)
}

const isFavorite = (dramaId) => {
  return props.favorites.includes(dramaId)
}

const toggleFavorite = () => {
  emit('toggleFavorite', props.drama.id)
}

const isInWatchlist = (dramaId) => {
  return props.watchlist.includes(dramaId)
}

const toggleWatchlist = () => {
  emit('toggleWatchlist', props.drama.id)
}

const openRatingModal = () => {
  emit('openRatingModal')
}

const openNoteModal = () => {
  emit('openNoteModal')
}

const openShareModal = () => {
  emit('openShareModal')
}

const openDiscussModal = () => {
  emit('openDiscussModal')
}

const formatPlatform = (platform) => {
  if (Array.isArray(platform)) {
    return platform.join('、')
  }
  return platform
}

const getNextUpdate = (drama) => {
  if (!drama || !drama.is_ongoing || !drama.update_days || drama.update_days.length === 0) {
    return '已完结'
  }
  
  const today = new Date().getDay()
  let nextDay = -1
  for (let i = 1; i <= 7; i++) {
    const day = (today + i) % 7
    if (drama.update_days.includes(day)) {
      nextDay = day
      break
    }
  }
  
  if (nextDay === -1) {
    return '暂无更新计划'
  }
  
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return days[nextDay]
}
</script>