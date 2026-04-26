<template>
  <div class="home">
    <!-- 今日更新组件 -->
    <TodayUpdate 
      :todayUpdates="todayUpdates"
      @select="handleSelectDrama"
    />

    <!-- 筛选面板组件 -->
    <FilterPanel 
      :currentFilters="uiStore.currentFilters"
      :genres="genres"
      :platforms="platforms"
      :ratingOptions="ratingOptions"
      @filter="uiStore.setFilter"
    />

    <!-- 搜索结果 -->
    <div v-if="searchResults.length > 0" class="search-results">
      <div class="results-count">找到 {{ searchResults.length }} 部相关剧集</div>
      <div class="drama-grid">
        <DramaCard 
          v-for="drama in searchResults" 
          :key="drama.id"
          :drama="drama"
          @select="handleSelectDrama"
        />
      </div>
    </div>

    <!-- 无搜索结果 -->
    <div v-else-if="uiStore.searchQuery" class="empty-result">
      <div class="icon">🔍</div>
      <h3>没有找到"{{ uiStore.searchQuery }}"相关的剧</h3>
      <p>试试：检查拼写 · 使用别名搜索 · 浏览热门剧集</p>
    </div>

    <!-- 热门和推荐 -->
    <div v-else>
      <div class="hot-section">
        <h2 class="section-title">🔥 热门在追</h2>
        <div class="drama-grid">
          <DramaCard 
            v-for="drama in hotDramas" 
            :key="drama.id"
            :drama="drama"
            @select="handleSelectDrama"
          />
        </div>
      </div>

      <div class="recommendation-section">
        <h2 class="section-title">💡 为你推荐</h2>
        <div class="drama-grid">
          <DramaCard 
            v-for="drama in recommendations" 
            :key="drama.id"
            :drama="drama"
            @select="handleSelectDrama"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useDramaStore, useUIStore } from '../store'
import DramaCard from '../components/DramaCard.vue'
import FilterPanel from '../components/FilterPanel.vue'
import TodayUpdate from '../components/TodayUpdate.vue'
import { dramas } from '../data/drama.js'

// Router
const router = useRouter()

// Store
const dramaStore = useDramaStore()
const uiStore = useUIStore()

// 常量
const genres = ['全部', '古装', '都市', '悬疑', '科幻', '爱情', '武侠', '警匪', '职业', '商战']
const platforms = ['全部', '腾讯视频', '爱奇艺', '优酷', '芒果TV', '湖南卫视', '东方卫视']
const ratingOptions = [
  { label: '全部', value: 0 },
  { label: '9分以上', value: 9 },
  { label: '8分以上', value: 8 },
  { label: '7分以上', value: 7 }
]

// 计算属性
const filteredDramas = computed(() => {
  const { genre, platform, rating } = uiStore.currentFilters
  return dramas.filter(drama => {
    let match = true
    
    if (genre !== '全部') {
      match = match && drama.genre.includes(genre)
    }
    
    if (platform !== '全部') {
      if (Array.isArray(drama.platform)) {
        match = match && drama.platform.includes(platform)
      } else {
        match = match && drama.platform === platform
      }
    }
    
    if (rating > 0) {
      match = match && drama.rating >= rating
    }
    
    return match
  })
})

const searchResults = computed(() => {
  if (!uiStore.searchQuery) return []
  
  const query = uiStore.searchQuery.toLowerCase()
  return dramas.filter(drama => {
    const searchableText = [
      drama.title,
      ...drama.aliases,
      ...drama.genre,
      Array.isArray(drama.platform) ? drama.platform.join(' ') : drama.platform,
      ...drama.actors
    ].join(' ').toLowerCase()
    return searchableText.includes(query)
  })
})

const hotDramas = computed(() => {
  return filteredDramas.value.slice(0, 12)
})

const recommendations = computed(() => {
  return dramaStore.getRecommendations(dramaStore.favorites)
})

const todayUpdates = computed(() => {
  const now = new Date()
  const today = now.getDay()
  const currentHour = now.getHours()

  return dramas
    .filter(drama => {
      return drama.is_ongoing && drama.update_days && drama.update_days.includes(today)
    })
    .map(drama => {
      const updateStatus = getUpdateStatus(drama, currentHour)
      return {
        ...drama,
        updateStatus
      }
    })
})

const getUpdateStatus = (drama, currentHour) => {
  const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const todayIndex = new Date().getDay()
  const todayName = dayNames[todayIndex]

  if (currentHour >= 20) {
    return {
      type: 'updating',
      text: '更新中',
      timeHint: `今晚 ${currentHour}:00 更新第${drama.current_episode + 1}集`
    }
  } else if (currentHour >= 18) {
    return {
      type: 'soon',
      text: '即将更新',
      timeHint: `今晚 20:00 更新第${drama.current_episode + 1}集`
    }
  } else if (currentHour >= 12) {
    return {
      type: 'waiting',
      text: '今日更新',
      timeHint: `今晚 20:00 更新第${drama.current_episode + 1}集`
    }
  } else {
    return {
      type: 'waiting',
      text: '今日更新',
      timeHint: `${todayName}更新第${drama.current_episode + 1}集`
    }
  }
}

// 方法
const handleSelectDrama = (drama) => {
  router.push({ name: 'DramaDetail', params: { id: drama.id } })
}
</script>

<style scoped>
.home {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.search-results {
  margin: 30px 0;
}

.results-count {
  font-size: 16px;
  color: #666;
  margin-bottom: 15px;
  font-weight: 500;
}

.empty-result {
  text-align: center;
  padding: 60px 20px;
  background: #f9f9f9;
  border-radius: 8px;
  margin: 30px 0;
}

.empty-result .icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.empty-result h3 {
  font-size: 20px;
  color: #333;
  margin-bottom: 10px;
}

.empty-result p {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

.hot-section,
.recommendation-section {
  margin: 40px 0;
}

.section-title {
  font-size: 24px;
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
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

@media (max-width: 768px) {
  .home {
    padding: 10px;
  }
  
  .drama-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 15px;
  }
  
  .section-title {
    font-size: 20px;
  }
}
</style>