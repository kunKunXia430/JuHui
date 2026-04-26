<template>
  <div class="drama-card" @click="navigateToDetail">
    <img :src="drama.poster_url" :alt="drama.title" class="drama-poster">
    <div class="drama-info">
      <div class="drama-title">{{ drama.title }}</div>
      <div class="drama-summary">{{ drama.summary }}</div>
      <div class="drama-tags">
        <span v-for="genre in drama.genre" :key="genre" class="drama-tag">{{ genre }}</span>
      </div>
      <div class="drama-meta">
        <span class="rating">{{ drama.rating }}分</span>
        <span class="status">{{ drama.is_ongoing ? '更新中' : '已完结' }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Drama } from '../types'

const router = useRouter()

const props = defineProps<{
  drama: Drama
}>()

const navigateToDetail = (): void => {
  router.push({ name: 'DramaDetail', params: { id: props.drama.id } })
}
</script>

<style scoped>
.drama-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

body.dark .drama-card {
  background: #2a2a2a;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.drama-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

body.dark .drama-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
}

.drama-poster {
  width: 100%;
  height: 180px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.drama-card:hover .drama-poster {
  transform: scale(1.05);
}

.drama-info {
  padding: 12px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.drama-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

body.dark .drama-title {
  color: #e0e0e0;
}

.drama-summary {
  font-size: 12px;
  color: #666;
  margin-bottom: 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

body.dark .drama-summary {
  color: #999;
}

.drama-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.drama-tag {
  background: #f0f0f0;
  color: #666;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  transition: all 0.3s ease;
}

body.dark .drama-tag {
  background: #3a3a3a;
  color: #999;
}

.drama-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid #f0f0f0;
}

body.dark .drama-meta {
  border-top-color: #3a3a3a;
}

.rating {
  font-size: 14px;
  font-weight: 600;
  color: #ff6b6b;
}

.status {
  font-size: 12px;
  color: #999;
  padding: 2px 8px;
  border-radius: 12px;
  background: #f0f0f0;
}

body.dark .status {
  background: #3a3a3a;
  color: #666;
}

@media (max-width: 768px) {
  .drama-poster {
    height: 180px;
  }
  
  .drama-info {
    padding: 12px;
  }
  
  .drama-title {
    font-size: 14px;
  }
  
  .drama-summary {
    font-size: 13px;
  }
}
</style>
