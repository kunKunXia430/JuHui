import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const STORAGE_KEYS = {
    CURRENT_USER: 'dramaCurrentUser',
    USERS: 'dramaUsers'
}

export const useUserStore = defineStore('user', () => {
    // 响应式状态
    const currentUser = ref(JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null'))
    const users = ref(JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '{}'))

    // 自动持久化
    watch(currentUser, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newValue))
    }, { deep: true })

    watch(users, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(newValue))
    }, { deep: true })

    // 计算属性
    const isLoggedIn = computed(() => !!currentUser.value)

    // 方法
    const login = ({ phone, password }) => {
        const user = users.value[phone]
        if (!user || user.password !== password) {
            return { success: false, message: '手机号或密码错误' }
        }
        
        currentUser.value = { phone }
        loadUserData()
        return { success: true, message: '登录成功' }
    }

    const register = ({ phone, password }) => {
        if (users.value[phone]) {
            return { success: false, message: '该手机号已注册' }
        }

        users.value[phone] = {
            phone,
            password,
            favorites: [],
            watchlist: [],
            progress: {}
        }
        currentUser.value = { phone }
        return { success: true, message: '注册成功' }
    }

    const logout = () => {
        currentUser.value = null
    }

    const validatePhone = (phone) => {
        return /^1[3-9]\d{9}$/.test(phone)
    }

    const validatePassword = (password) => {
        return password.length >= 6 && password.length <= 20
    }

    const loadUserData = () => {
        // 用户数据已通过 watch 自动加载
    }

    const getUserData = computed(() => {
        if (!currentUser.value) return null
        return users.value[currentUser.value.phone] || null
    })

    return {
        // 状态
        currentUser,
        users,
        
        // 计算属性
        isLoggedIn,
        getUserData,
        
        // 方法
        login,
        register,
        logout,
        validatePhone,
        validatePassword
    }
})