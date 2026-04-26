import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '../../src/store/user'
import type { User } from '../../src/types'

describe('User Store 测试', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('应该正确初始化状态', () => {
    const userStore = useUserStore()
    expect(userStore.currentUser).toBe(null)
    expect(userStore.isLoggedIn).toBe(false)
  })

  it('应该正确注册新用户', () => {
    const userStore = useUserStore()
    const result = userStore.register({
      phone: '13800138000',
      password: '123456'
    })

    expect(result.success).toBe(true)
    expect(result.message).toBe('注册成功')
    expect(userStore.isLoggedIn).toBe(true)
    expect(userStore.currentUser?.phone).toBe('13800138000')
  })

  it('应该拒绝重复注册', () => {
    const userStore = useUserStore()
    userStore.register({
      phone: '13800138000',
      password: '123456'
    })

    const result = userStore.register({
      phone: '13800138000',
      password: '123456'
    })

    expect(result.success).toBe(false)
    expect(result.message).toBe('该手机号已注册')
  })

  it('应该正确登录', () => {
    const userStore = useUserStore()
    userStore.register({
      phone: '13800138000',
      password: '123456'
    })

    userStore.logout()

    const result = userStore.login({
      phone: '13800138000',
      password: '123456'
    })

    expect(result.success).toBe(true)
    expect(result.message).toBe('登录成功')
    expect(userStore.isLoggedIn).toBe(true)
  })

  it('应该拒绝错误密码登录', () => {
    const userStore = useUserStore()
    userStore.register({
      phone: '13800138000',
      password: '123456'
    })

    userStore.logout()

    const result = userStore.login({
      phone: '13800138000',
      password: 'wrongpassword'
    })

    expect(result.success).toBe(false)
    expect(result.message).toBe('手机号或密码错误')
  })

  it('应该正确退出登录', () => {
    const userStore = useUserStore()
    userStore.register({
      phone: '13800138000',
      password: '123456'
    })

    expect(userStore.isLoggedIn).toBe(true)

    userStore.logout()

    expect(userStore.isLoggedIn).toBe(false)
    expect(userStore.currentUser).toBe(null)
  })

  it('应该验证手机号格式', () => {
    const userStore = useUserStore()
    expect(userStore.validatePhone('13800138000')).toBe(true)
    expect(userStore.validatePhone('1234567890')).toBe(false)
    expect(userStore.validatePhone('abc')).toBe(false)
  })

  it('应该验证密码长度', () => {
    const userStore = useUserStore()
    expect(userStore.validatePassword('123456')).toBe(true)
    expect(userStore.validatePassword('12345')).toBe(false)
    expect(userStore.validatePassword('123456789012345678901')).toBe(false)
  })
})
