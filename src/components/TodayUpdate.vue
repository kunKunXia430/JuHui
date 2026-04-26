<template>
  <div v-if="todayUpdates.length > 0" class="today-update">
    <h3>📺 {{ sectionTitle }}</h3>
    <div class="update-list">
      <div
        v-for="drama in todayUpdates"
        :key="drama.id"
        class="update-item"
        @click="selectDrama(drama)"
      >
        <div class="update-header">
          <span class="update-title">{{ drama.title }}</span>
          <span :class="['update-badge', drama.updateStatus.type]">
            {{ drama.updateStatus.text }}
          </span>
        </div>
        <div class="update-info">
          <span class="update-episode">更新至第{{ drama.current_episode }}集</span>
          <span class="update-time">{{ drama.updateStatus.timeHint }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Drama } from '../types'

interface TodayUpdateDrama extends Drama {
  updateStatus: {
    type: 'updating' | 'soon' | 'waiting'
    text: string
    timeHint: string
  }
}

const props = defineProps<{
  todayUpdates: TodayUpdateDrama[]
}>()

const emit = defineEmits<{
  (e: 'select', drama: TodayUpdateDrama): void
}>()

const sectionTitle = computed(() => {
  const count = props.todayUpdates.length
  const now = new Date()
  const hour = now.getHours()

  if (count === 0) return '今日更新'

  if (hour < 12) {
    return `🌅 今日更新（${count}部）`
  } else if (hour < 18) {
    return `☀️ 今日更新（${count}部）`
  } else {
    return `🌙 今日更新（${count}部）`
  }
})

const selectDrama = (drama: TodayUpdateDrama): void => {
  emit('select', drama)
}
</script>

<style scoped>
.today-update {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
  color: white;
}

.today-update h3 {
  margin: 0 0 15px 0;
  font-size: 18px;
  font-weight: 600;
}

.update-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.update-item {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  padding: 12px 15px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.update-item:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateX(5px);
}

.update-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.update-title {
  font-weight: 600;
  font-size: 15px;
}

.update-badge {
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 10px;
  font-weight: 500;
}

.update-badge.updating {
  background: rgba(76, 175, 80, 0.9);
  color: white;
}

.update-badge.soon {
  background: rgba(255, 152, 0, 0.9);
  color: white;
}

.update-badge.waiting {
  background: rgba(255, 255, 255, 0.3);
  color: white;
}

.update-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  opacity: 0.9;
}

.update-episode {
  font-weight: 500;
}

.update-time {
  font-size: 12px;
  opacity: 0.8;
}
</style>
