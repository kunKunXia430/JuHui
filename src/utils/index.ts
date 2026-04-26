import type { Drama } from '../types'

export interface FormatPlatform {
  (platform: string | string[]): string
}

export interface GetNextUpdate {
  (drama: Drama): string
}

export interface Debounce<T extends (...args: any[]) => any> {
  (func: T, delay: number): (...args: Parameters<T>) => void
}

export interface ValidatePhone {
  (phone: string): boolean
}

export interface ValidatePassword {
  (password: string): boolean
}

export const formatPlatform: FormatPlatform = (platform) => {
  if (Array.isArray(platform)) {
    return platform.join('、')
  }
  return platform
}

export const getNextUpdate: GetNextUpdate = (drama) => {
  if (!drama) {
    return '已完结'
  }

  if (!drama.is_ongoing) {
    return '已完结'
  }

  if (!drama.update_days || drama.update_days.length === 0) {
    return '暂无更新计划'
  }

  const today = new Date().getDay()
  let nextDay = -1
  for (let i = 1; i <= 7; i++) {
    const day = (today + i) % 7
    if (drama.update_days.includes(day)) {
      nextDay = day
      break
    }
  }

  if (nextDay === -1) {
    return '暂无更新计划'
  }

  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return days[nextDay]
}

export const debounce: Debounce<(...args: any[]) => any> = (func, delay) => {
  let timeoutId: ReturnType<typeof setTimeout> | undefined
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func.apply(null, args), delay)
  }
}

export const validatePhone: ValidatePhone = (phone) => {
  return /^1[3-9]\d{9}$/.test(phone)
}

export const validatePassword: ValidatePassword = (password) => {
  return password.length >= 6 && password.length <= 20
}
