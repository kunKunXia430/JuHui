import { defineStore } from 'pinia'
import { ref, watch, computed } from 'vue'
import { dramas } from '../data/drama.js'

const STORAGE_KEYS = {
    FAVORITES: 'dramaFavorites',
    WATCHLIST: 'dramaWatchlist',
    RATINGS: 'dramaRatings',
    NOTES: 'dramaNotes',
    WATCH_HISTORY: 'dramaWatchHistory',
    DISCUSSIONS: 'dramaDiscussions'
}

export const useDramaStore = defineStore('drama', () => {
    // 响应式状态
    const favorites = ref(JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES) || '[]'))
    const watchlist = ref(JSON.parse(localStorage.getItem(STORAGE_KEYS.WATCHLIST) || '[]'))
    const ratings = ref(JSON.parse(localStorage.getItem(STORAGE_KEYS.RATINGS) || '{}'))
    const notes = ref(JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTES) || '{}'))
    const watchHistory = ref(JSON.parse(localStorage.getItem(STORAGE_KEYS.WATCH_HISTORY) || '{}'))
    const discussions = ref(JSON.parse(localStorage.getItem(STORAGE_KEYS.DISCUSSIONS) || '{}'))

    // 自动持久化
    watch(favorites, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(newValue))
    }, { deep: true })

    watch(watchlist, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(newValue))
    }, { deep: true })

    watch(ratings, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify(newValue))
    }, { deep: true })

    watch(notes, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(newValue))
    }, { deep: true })

    watch(watchHistory, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.WATCH_HISTORY, JSON.stringify(newValue))
    }, { deep: true })

    watch(discussions, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.DISCUSSIONS, JSON.stringify(newValue))
    }, { deep: true })

    // 收藏相关
    const isFavorite = (dramaId) => favorites.value.includes(dramaId)

    const toggleFavorite = (dramaId) => {
        const index = favorites.value.indexOf(dramaId)
        if (index > -1) {
            favorites.value.splice(index, 1)
        } else {
            favorites.value.push(dramaId)
        }
    }

    const favoriteDramas = computed(() => {
        return dramas.filter(drama => favorites.value.includes(drama.id))
    })

    // 追更列表相关
    const isInWatchlist = (dramaId) => watchlist.value.includes(dramaId)

    const toggleWatchlist = (dramaId) => {
        const index = watchlist.value.indexOf(dramaId)
        if (index > -1) {
            watchlist.value.splice(index, 1)
        } else {
            watchlist.value.push(dramaId)
        }
    }

    // 评分相关
    const getDramaRatings = (dramaId) => {
        return ratings.value[dramaId] || []
    }

    const addRating = (dramaId, ratingData) => {
        if (!ratings.value[dramaId]) {
            ratings.value[dramaId] = []
        }
        
        const existingIndex = ratings.value[dramaId].findIndex(
            r => r.userPhone === ratingData.userPhone
        )
        
        if (existingIndex > -1) {
            ratings.value[dramaId][existingIndex] = ratingData
        } else {
            ratings.value[dramaId].push(ratingData)
        }
    }

    // 笔记相关
    const getNote = (phone, dramaId) => {
        const key = `${phone}_${dramaId}`
        return notes.value[key] || ''
    }

    const saveNote = (phone, dramaId, content) => {
        const key = `${phone}_${dramaId}`
        if (content.trim()) {
            notes.value[key] = content
        } else {
            delete notes.value[key]
        }
    }

    // 观看历史相关
    const addToWatchHistory = (dramaId, phone = 'guest') => {
        if (!watchHistory.value[phone]) {
            watchHistory.value[phone] = []
        }

        const existingIndex = watchHistory.value[phone].findIndex(
            item => item.id === dramaId
        )
        if (existingIndex > -1) {
            watchHistory.value[phone].splice(existingIndex, 1)
        }

        const drama = dramas.find(d => d.id === dramaId)
        watchHistory.value[phone].unshift({
            id: dramaId,
            drama: drama,
            timestamp: new Date().toISOString()
        })

        watchHistory.value[phone] = watchHistory.value[phone].slice(0, 50)
    }

    const getWatchHistory = (phone) => {
        return watchHistory.value[phone] || []
    }

    // 讨论相关
    const getDramaDiscussions = (dramaId) => {
        return discussions.value[dramaId] || []
    }

    const addDiscussion = (dramaId, discussionData) => {
        if (!discussions.value[dramaId]) {
            discussions.value[dramaId] = []
        }
        discussions.value[dramaId].unshift(discussionData)
    }

    const updateDiscussion = (dramaId, index, updates) => {
        if (discussions.value[dramaId] && discussions.value[dramaId][index]) {
            Object.assign(discussions.value[dramaId][index], updates)
        }
    }

    const deleteDiscussion = (dramaId, index) => {
        if (discussions.value[dramaId]) {
            discussions.value[dramaId].splice(index, 1)
        }
    }

    // 推荐算法
    const getRecommendations = (favoriteIds = []) => {
        if (favoriteIds.length === 0) {
            return dramas.slice(0, 6)
        }

        const favoriteDramas = dramas.filter(d => favoriteIds.includes(d.id))
        const favoriteGenres = new Set()
        favoriteDramas.forEach(drama => {
            drama.genre.forEach(genre => favoriteGenres.add(genre))
        })

        return dramas
            .filter(d => !favoriteIds.includes(d.id))
            .map(drama => {
                let score = 0
                drama.genre.forEach(genre => {
                    if (favoriteGenres.has(genre)) {
                        score += 10
                    }
                })
                score += drama.rating * 2
                return { ...drama, score }
            })
            .sort((a, b) => b.score - a.score)
            .slice(0, 6)
    }

    return {
        // 状态
        favorites,
        watchlist,
        ratings,
        notes,
        watchHistory,
        discussions,

        // 收藏
        isFavorite,
        toggleFavorite,
        favoriteDramas,

        // 追更
        isInWatchlist,
        toggleWatchlist,

        // 评分
        getDramaRatings,
        addRating,

        // 笔记
        getNote,
        saveNote,

        // 历史
        addToWatchHistory,
        getWatchHistory,

        // 讨论
        getDramaDiscussions,
        addDiscussion,
        updateDiscussion,
        deleteDiscussion,

        // 推荐
        getRecommendations
    }
})