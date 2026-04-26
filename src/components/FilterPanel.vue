<template>
  <div class="filter-section">
    <div class="filter-group">
      <div class="filter-title">类型</div>
      <div class="filter-buttons">
        <button 
          v-for="genre in genres" 
          :key="genre"
          class="filter-btn" 
          :class="{ active: currentFilters.genre === genre }"
          @click="setFilter('genre', genre)"
        >{{ genre }}</button>
      </div>
    </div>
    <div class="filter-group">
      <div class="filter-title">平台</div>
      <div class="filter-buttons">
        <button 
          v-for="platform in platforms" 
          :key="platform"
          class="filter-btn" 
          :class="{ active: currentFilters.platform === platform }"
          @click="setFilter('platform', platform)"
        >{{ platform }}</button>
      </div>
    </div>
    <div class="filter-group">
      <div class="filter-title">评分</div>
      <div class="filter-buttons">
        <button 
          v-for="rating in ratingOptions" 
          :key="rating.value"
          class="filter-btn" 
          :class="{ active: currentFilters.rating === rating.value }"
          @click="setFilter('rating', rating.value)"
        >{{ rating.label }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
// Props
const props = defineProps({
  currentFilters: {
    type: Object,
    default: () => ({
      genre: '全部',
      platform: '全部',
      rating: 0
    })
  },
  genres: {
    type: Array,
    default: () => ['全部', '古装', '都市', '悬疑', '科幻', '爱情', '武侠', '警匪', '职业', '商战']
  },
  platforms: {
    type: Array,
    default: () => ['全部', '腾讯视频', '爱奇艺', '优酷', '芒果TV', '湖南卫视', '东方卫视']
  },
  ratingOptions: {
    type: Array,
    default: () => [
      { label: '全部', value: 0 },
      { label: '9分以上', value: 9 },
      { label: '8分以上', value: 8 },
      { label: '7分以上', value: 7 }
    ]
  }
})

// Emits
const emit = defineEmits(['filter'])

// 方法
const setFilter = (type, value) => {
  emit('filter', type, value)
}
</script>