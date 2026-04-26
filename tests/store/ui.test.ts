import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUIStore } from '../../src/store/ui'

describe('UI Store 测试', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('应该正确初始化主题状态', () => {
    const uiStore = useUIStore()
    expect(uiStore.isDarkMode).toBeDefined()
  })

  it('应该正确切换主题', () => {
    const uiStore = useUIStore()
    const initialMode = uiStore.isDarkMode

    uiStore.toggleTheme()

    expect(uiStore.isDarkMode).toBe(!initialMode)
  })

  it('应该正确初始化模态框状态', () => {
    const uiStore = useUIStore()
    expect(uiStore.showDetailModal).toBe(false)
    expect(uiStore.showLoginModal).toBe(false)
    expect(uiStore.showRegisterModal).toBe(false)
  })

  it('应该正确打开详情模态框', () => {
    const uiStore = useUIStore()
    const mockDrama = { id: 'test', title: '测试剧集' }

    uiStore.openDetail(mockDrama)

    expect(uiStore.showDetailModal).toBe(true)
    expect(uiStore.currentDrama).toEqual(mockDrama)
  })

  it('应该正确关闭详情模态框', () => {
    const uiStore = useUIStore()
    const mockDrama = { id: 'test', title: '测试剧集' }

    uiStore.openDetail(mockDrama)
    uiStore.closeDetail()

    expect(uiStore.showDetailModal).toBe(false)
  })

  it('应该正确打开登录模态框', () => {
    const uiStore = useUIStore()
    uiStore.openLoginModal()

    expect(uiStore.showLoginModal).toBe(true)
  })

  it('应该正确关闭登录模态框', () => {
    const uiStore = useUIStore()
    uiStore.openLoginModal()
    uiStore.closeLoginModal()

    expect(uiStore.showLoginModal).toBe(false)
  })

  it('应该正确打开注册模态框', () => {
    const uiStore = useUIStore()
    uiStore.openRegisterModal()

    expect(uiStore.showRegisterModal).toBe(true)
  })

  it('应该正确关闭注册模态框', () => {
    const uiStore = useUIStore()
    uiStore.openRegisterModal()
    uiStore.closeRegisterModal()

    expect(uiStore.showRegisterModal).toBe(false)
  })

  it('应该正确打开评分模态框', () => {
    const uiStore = useUIStore()
    uiStore.openRatingModal()

    expect(uiStore.showRatingModal).toBe(true)
  })

  it('应该正确关闭评分模态框', () => {
    const uiStore = useUIStore()
    uiStore.openRatingModal()
    uiStore.closeRatingModal()

    expect(uiStore.showRatingModal).toBe(false)
  })

  it('应该正确打开笔记模态框', () => {
    const uiStore = useUIStore()
    uiStore.openNoteModal()

    expect(uiStore.showNoteModal).toBe(true)
  })

  it('应该正确关闭笔记模态框', () => {
    const uiStore = useUIStore()
    uiStore.openNoteModal()
    uiStore.closeNoteModal()

    expect(uiStore.showNoteModal).toBe(false)
  })

  it('应该正确设置搜索查询', () => {
    const uiStore = useUIStore()
    uiStore.setSearchQuery('测试搜索')

    expect(uiStore.searchQuery).toBe('测试搜索')
  })

  it('应该正确清除搜索', () => {
    const uiStore = useUIStore()
    uiStore.setSearchQuery('测试搜索')
    uiStore.clearSearch()

    expect(uiStore.searchQuery).toBe('')
  })

  it('应该正确设置筛选条件', () => {
    const uiStore = useUIStore()
    uiStore.setFilter('genre', '古装')

    expect(uiStore.currentFilters.genre).toBe('古装')
  })

  it('应该正确切换用户菜单', () => {
    const uiStore = useUIStore()
    expect(uiStore.userMenuVisible).toBe(false)

    uiStore.toggleUserMenu()
    expect(uiStore.userMenuVisible).toBe(true)

    uiStore.toggleUserMenu()
    expect(uiStore.userMenuVisible).toBe(false)
  })

  it('应该正确关闭用户菜单', () => {
    const uiStore = useUIStore()
    uiStore.toggleUserMenu()
    expect(uiStore.userMenuVisible).toBe(true)

    uiStore.closeUserMenu()
    expect(uiStore.userMenuVisible).toBe(false)
  })
})
