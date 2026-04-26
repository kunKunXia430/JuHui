import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const STORAGE_KEYS = {
    THEME: 'dramaTheme'
}

export const useUIStore = defineStore('ui', () => {
    // 主题状态
    const isDarkMode = ref(localStorage.getItem(STORAGE_KEYS.THEME) === 'dark')

    // 弹窗状态
    const showDetailModal = ref(false)
    const showLoginModal = ref(false)
    const showRegisterModal = ref(false)
    const showFavoritesModal = ref(false)
    const showActorModal = ref(false)
    const showRatingModal = ref(false)
    const showNoteModal = ref(false)
    const showShareModal = ref(false)
    const showDiscussModal = ref(false)
    const showWatchHistoryModal = ref(false)
    const showCalendarModal = ref(false)

    // 当前选中
    const currentDrama = ref(null)
    const selectedActor = ref('')

    // 搜索和筛选
    const searchQuery = ref('')
    const currentFilters = ref({
        genre: '全部',
        platform: '全部',
        rating: 0
    })

    // 用户菜单
    const userMenuVisible = ref(false)

    // 持久化主题
    watch(isDarkMode, (newValue) => {
        document.body.classList.toggle('dark', newValue)
        localStorage.setItem(STORAGE_KEYS.THEME, newValue ? 'dark' : 'light')
    })

    // 初始化主题
    const initTheme = () => {
        const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME)
        isDarkMode.value = savedTheme === 'dark'
        document.body.classList.toggle('dark', isDarkMode.value)
    }

    // 主题切换
    const toggleTheme = () => {
        isDarkMode.value = !isDarkMode.value
    }

    // 弹窗控制
    const openDetail = (drama) => {
        currentDrama.value = drama
        showDetailModal.value = true
    }

    const closeDetail = () => {
        showDetailModal.value = false
    }

    const openLoginModal = () => {
        showLoginModal.value = true
    }

    const closeLoginModal = () => {
        showLoginModal.value = false
    }

    const openRegisterModal = () => {
        showRegisterModal.value = true
    }

    const closeRegisterModal = () => {
        showRegisterModal.value = false
    }

    const openFavoritesModal = () => {
        showFavoritesModal.value = true
    }

    const closeFavoritesModal = () => {
        showFavoritesModal.value = false
    }

    const openActorModal = (actor) => {
        selectedActor.value = actor
        showActorModal.value = true
    }

    const closeActorModal = () => {
        showActorModal.value = false
    }

    const openRatingModal = () => {
        showRatingModal.value = true
    }

    const closeRatingModal = () => {
        showRatingModal.value = false
    }

    const openNoteModal = () => {
        showNoteModal.value = true
    }

    const closeNoteModal = () => {
        showNoteModal.value = false
    }

    const openShareModal = () => {
        showShareModal.value = true
    }

    const closeShareModal = () => {
        showShareModal.value = false
    }

    const openDiscussModal = () => {
        showDiscussModal.value = true
    }

    const closeDiscussModal = () => {
        showDiscussModal.value = false
    }

    const openWatchHistoryModal = () => {
        showWatchHistoryModal.value = true
    }

    const closeWatchHistoryModal = () => {
        showWatchHistoryModal.value = false
    }

    const openCalendarModal = () => {
        showCalendarModal.value = true
    }

    const closeCalendarModal = () => {
        showCalendarModal.value = false
    }

    // 搜索和筛选
    const setSearchQuery = (query) => {
        searchQuery.value = query
    }

    const clearSearch = () => {
        searchQuery.value = ''
    }

    const setFilter = (type, value) => {
        currentFilters.value[type] = value
    }

    // 用户菜单
    const toggleUserMenu = () => {
        userMenuVisible.value = !userMenuVisible.value
    }

    const closeUserMenu = () => {
        userMenuVisible.value = false
    }

    return {
        // 主题
        isDarkMode,
        initTheme,
        toggleTheme,

        // 弹窗状态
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

        // 当前选中
        currentDrama,
        selectedActor,

        // 搜索筛选
        searchQuery,
        currentFilters,

        // 用户菜单
        userMenuVisible,

        // 方法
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