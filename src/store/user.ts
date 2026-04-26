import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { User } from '../types'

interface UserData extends User {
  favorites: string[]
  watchlist: string[]
  progress: Record<string, number>
}

interface LoginParams {
  phone: string
  password: string
}

interface LoginResult {
  success: boolean
  message: string
}

interface RegisterParams {
  phone: string
  password: string
}

interface RegisterResult {
  success: boolean
  message: string
}

const STORAGE_KEYS = {
    CURRENT_USER: 'dramaCurrentUser',
    USERS: 'dramaUsers'
}

export const useUserStore = defineStore('user', () => {
    const currentUser = ref<User | null>(JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null'))
    const users = ref<Record<string, UserData>>(JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '{}'))

    watch(currentUser, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newValue))
    }, { deep: true })

    watch(users, (newValue) => {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(newValue))
    }, { deep: true })

    const isLoggedIn = computed(() => !!currentUser.value)

    const login = ({ phone, password }: LoginParams): LoginResult => {
        const user = users.value[phone]
        if (!user || user.password !== password) {
            return { success: false, message: '手机号或密码错误' }
        }

        currentUser.value = { phone }
        loadUserData()
        return { success: true, message: '登录成功' }
    }

    const register = ({ phone, password }: RegisterParams): RegisterResult => {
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

    const logout = (): void => {
        currentUser.value = null
    }

    const validatePhone = (phone: string): boolean => {
        return /^1[3-9]\d{9}$/.test(phone)
    }

    const validatePassword = (password: string): boolean => {
        return password.length >= 6 && password.length <= 20
    }

    const loadUserData = (): void => {
        // 用户数据已通过 watch 自动加载
    }

    const getUserData = computed(() => {
        if (!currentUser.value) return null
        return users.value[currentUser.value.phone] || null
    })

    return {
        currentUser,
        users,

        isLoggedIn,
        getUserData,

        login,
        register,
        logout,
        validatePhone,
        validatePassword
    }
})
