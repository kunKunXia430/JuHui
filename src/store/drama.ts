import { defineStore } from 'pinia'
import { ref, watch, computed } from 'vue'
import { dramas } from '../data/drama'
import type { Drama } from '../types'

interface RatingData {
  userPhone: string
  score: number
  comment: string
  timestamp: string
}

interface DiscussionData {
  userPhone: string
  content: string
  timestamp: string
}

interface WatchHistoryItem {
  id: string
  drama: Drama
  timestamp: string
}

const STORAGE_KEYS = {
    FAVORITES: 'dramaFavorites',
    WATCHLIST: 'dramaWatchlist',
    RATINGS: 'dramaRatings',
    NOTES: 'dramaNotes',
    WATCH_HISTORY: 'dramaWatchHistory',
    DISCUSSIONS: 'dramaDiscussions'
}

export const useDramaStore = defineStore('drama', () => {
    const favorites = ref<string[]>(JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES) || '[]'))
    const watchlist = ref<string[]>(JSON.parse(localStorage.getItem(STORAGE_KEYS.WATCHLIST) || '[]'))
    const ratings = ref<Record<string, RatingData[]>>(JSON.parse(localStorage.getItem(STORAGE_KEYS.RATINGS) || '{}'))
    const notes = ref<Record<string, string>>(JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTES) || '{}'))
    const watchHistory = ref<Record<string, WatchHistoryItem[]>>(JSON.parse(localStorage.getItem(STORAGE_KEYS.WATCH_HISTORY) || '{}'))
    const discussions = ref<Record<string, DiscussionData[]>>(JSON.parse(localStorage.getItem(STORAGE_KEYS.DISCUSSIONS) || '{}'))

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

    const isFavorite = (dramaId: string): boolean => favorites.value.includes(dramaId)

    const toggleFavorite = (dramaId: string): void => {
        const index = favorites.value.indexOf(dramaId)
        if (index > -1) {
            favorites.value.splice(index, 1)
        } else {
            favorites.value.push(dramaId)
        }
    }

    const favoriteDramas = computed(() => {
        return dramas.filter((drama: Drama) => favorites.value.includes(drama.id))
    })

    const isInWatchlist = (dramaId: string): boolean => watchlist.value.includes(dramaId)

    const toggleWatchlist = (dramaId: string): void => {
        const index = watchlist.value.indexOf(dramaId)
        if (index > -1) {
            watchlist.value.splice(index, 1)
        } else {
            watchlist.value.push(dramaId)
        }
    }

    const getDramaRatings = (dramaId: string): RatingData[] => {
        return ratings.value[dramaId] || []
    }

    const addRating = (dramaId: string, ratingData: RatingData): void => {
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

    const getNote = (phone: string, dramaId: string): string => {
        const key = `${phone}_${dramaId}`
        return notes.value[key] || ''
    }

    const saveNote = (phone: string, dramaId: string, content: string): void => {
        const key = `${phone}_${dramaId}`
        if (content.trim()) {
            notes.value[key] = content
        } else {
            delete notes.value[key]
        }
    }

    const addToWatchHistory = (dramaId: string, phone: string = 'guest'): void => {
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
        if (drama) {
            watchHistory.value[phone].unshift({
                id: dramaId,
                drama: drama,
                timestamp: new Date().toISOString()
            })
        }

        watchHistory.value[phone] = watchHistory.value[phone].slice(0, 50)
    }

    const getWatchHistory = (phone: string): WatchHistoryItem[] => {
        return watchHistory.value[phone] || []
    }

    const getDramaDiscussions = (dramaId: string): DiscussionData[] => {
        return discussions.value[dramaId] || []
    }

    const addDiscussion = (dramaId: string, discussionData: DiscussionData): void => {
        if (!discussions.value[dramaId]) {
            discussions.value[dramaId] = []
        }
        discussions.value[dramaId].unshift(discussionData)
    }

    const updateDiscussion = (dramaId: string, index: number, updates: Partial<DiscussionData>): void => {
        if (discussions.value[dramaId] && discussions.value[dramaId][index]) {
            Object.assign(discussions.value[dramaId][index], updates)
        }
    }

    const deleteDiscussion = (dramaId: string, index: number): void => {
        if (disussions.value[dramaId]) {
            discussions.value[dramaId].splice(index, 1)
        }
    }

    const getRecommendations = (favoriteIds: string[] = []): Drama[] => {
        if (favoriteIds.length === 0) {
            return dramas.slice(0, 6)
        }

        const favoriteDramasList = dramas.filter((d: Drama) => favoriteIds.includes(d.id))
        const favoriteGenres = new Set<string>()
        favoriteDramasList.forEach((drama: Drama) => {
            drama.genre.forEach((genre: string) => favoriteGenres.add(genre))
        })

        return dramas
            .filter((d: Drama) => !favoriteIds.includes(d.id))
            .map((drama: Drama) => {
                let score = 0
                drama.genre.forEach((genre: string) => {
                    if (favoriteGenres.has(genre)) {
                        score += 10
                    }
                })
                score += drama.rating * 2
                return { ...drama, score }
            })
            .sort((a: any, b: any) => b.score - a.score)
            .slice(0, 6) as Drama[]
    }

    return {
        favorites,
        watchlist,
        ratings,
        notes,
        watchHistory,
        discussions,

        isFavorite,
        toggleFavorite,
        favoriteDramas,

        isInWatchlist,
        toggleWatchlist,

        getDramaRatings,
        addRating,

        getNote,
        saveNote,

        addToWatchHistory,
        getWatchHistory,

        getDramaDiscussions,
        addDiscussion,
        updateDiscussion,
        deleteDiscussion,

        getRecommendations
    }
})
