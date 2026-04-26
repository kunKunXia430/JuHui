import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { DramaFilters } from '../types'

const STORAGE_KEYS = {
    THEME: 'dramaTheme'
}

export const useUIStore = defineStore('ui', () => {
    const isDarkMode = ref<boolean>(localStorage.getItem(STORAGE_KEYS.THEME) === 'dark')

    const showDetailModal = ref<boolean>(false)
    const showLoginModal = ref<boolean>(false)
    const showRegisterModal = ref<boolean>(false)
    const showFavoritesModal = ref<boolean>(false)
    const showActorModal = ref<boolean>(false)
    const showRatingModal = ref<boolean>(false)
    const showNoteModal = ref<boolean>(false)
    const showShareModal = ref<boolean>(false)
    const showDiscussModal = ref<boolean>(false)
    const showWatchHistoryModal = ref<boolean>(false)
    const showCalendarModal = ref<boolean>(false)

    const currentDrama = ref<any>(null)
    const selectedActor = ref<string>('')

    const searchQuery = ref<string>('')
    const currentFilters = ref<DramaFilters>({
        genre: '全部',
        platform: '全部',
        rating: 0
    })

    const userMenuVisible = ref<boolean>(false)

    watch(isDarkMode, (newValue: boolean) => {
        document.body.classList.toggle('dark', newValue)
        localStorage.setItem(STORAGE_KEYS.THEME, newValue ? 'dark' : 'light')
    })

    const initTheme = (): void => {
        const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME)
        isDarkMode.value = savedTheme === 'dark'
        document.body.classList.toggle('dark', isDarkMode.value)
    }

    const toggleTheme = (): void => {
        isDarkMode.value = !isDarkMode.value
    }

    const openDetail = (drama: any): void => {
        currentDrama.value = drama
        showDetailModal.value = true
    }

    const closeDetail = (): void => {
        showDetailModal.value = false
    }

    const openLoginModal = (): void => {
        showLoginModal.value = true
    }

    const closeLoginModal = (): void => {
        showLoginModal.value = false
    }

    const openRegisterModal = (): void => {
        showRegisterModal.value = true
    }

    const closeRegisterModal = (): void => {
        showRegisterModal.value = false
    }

    const openFavoritesModal = (): void => {
        showFavoritesModal.value = true
    }

    const closeFavoritesModal = (): void => {
        showFavoritesModal.value = false
    }

    const openActorModal = (actor: string): void => {
        selectedActor.value = actor
        showActorModal.value = true
    }

    const closeActorModal = (): void => {
        showActorModal.value = false
    }

    const openRatingModal = (): void => {
        showRatingModal.value = true
    }

    const closeRatingModal = (): void => {
        showRatingModal.value = false
    }

    const openNoteModal = (): void => {
        showNoteModal.value = true
    }

    const closeNoteModal = (): void => {
        showNoteModal.value = false
    }

    const openShareModal = (): void => {
        showShareModal.value = true
    }

    const closeShareModal = (): void => {
        showShareModal.value = false
    }

    const openDiscussModal = (): void => {
        showDiscussModal.value = true
    }

    const closeDiscussModal = (): void => {
        showDiscussModal.value = false
    }

    const openWatchHistoryModal = (): void => {
        showWatchHistoryModal.value = true
    }

    const closeWatchHistoryModal = (): void => {
        showWatchHistoryModal.value = false
    }

    const openCalendarModal = (): void => {
        showCalendarModal.value = true
    }

    const closeCalendarModal = (): void => {
        showCalendarModal.value = false
    }

    const setSearchQuery = (query: string): void => {
        searchQuery.value = query
    }

    const clearSearch = (): void => {
        searchQuery.value = ''
    }

    const setFilter = (type: keyof DramaFilters, value: any): void => {
        currentFilters.value[type] = value
    }

    const toggleUserMenu = (): void => {
        userMenuVisible.value = !userMenuVisible.value
    }

    const closeUserMenu = (): void => {
        userMenuVisible.value = false
    }

    return {
        isDarkMode,
        initTheme,
        toggleTheme,

        showDetailModal,
        showLoginModal,
        showRegisterModal,
        showFavoritesModal,
        showActorModal,
        showRatingModal,
        showNoteModal,
        showShareModal,
        showDiscussModal,
        showWatchHistoryModal,
        showCalendarModal,

        currentDrama,
        selectedActor,

        searchQuery,
        currentFilters,

        userMenuVisible,

        openDetail,
        closeDetail,
        openLoginModal,
        closeLoginModal,
        openRegisterModal,
        closeRegisterModal,
        openFavoritesModal,
        closeFavoritesModal,
        openActorModal,
        closeActorModal,
        openRatingModal,
        closeRatingModal,
        openNoteModal,
        closeNoteModal,
        openShareModal,
        closeShareModal,
        openDiscussModal,
        closeDiscussModal,
        openWatchHistoryModal,
        closeWatchHistoryModal,
        openCalendarModal,
        closeCalendarModal,
        setSearchQuery,
        clearSearch,
        setFilter,
        toggleUserMenu,
        closeUserMenu
    }
})
