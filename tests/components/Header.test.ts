import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import Header from '../../src/components/Header.vue'
import type { User } from '../../src/types'

const mockPush = vi.fn()
const mockToggleTheme = vi.fn()
const mockLogout = vi.fn()

vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: mockPush
  })
}))

vi.mock('../../src/store', () => ({
  useUIStore: () => ({
    isDarkMode: false,
    toggleTheme: mockToggleTheme,
    setSearchQuery: vi.fn(),
    clearSearch: vi.fn()
  }),
  useUserStore: () => ({
    currentUser: null,
    logout: mockLogout
  })
}))

describe('Header 组件测试', () => {
  const mockUser: User = {
    phone: '13800138000'
  }

  beforeEach(() => {
    mockPush.mockClear()
  })

  it('应该正确渲染未登录状态', () => {
    const wrapper = mount(Header, {
      props: {
        searchQuery: '',
        currentUser: null
      }
    })

    expect(wrapper.find('#loginBtn').exists()).toBe(true)
    expect(wrapper.find('#registerBtn').exists()).toBe(true)
    expect(wrapper.find('.user-menu-container').exists()).toBe(false)
  })

  it('应该正确渲染已登录状态', () => {
    const wrapper = mount(Header, {
      props: {
        searchQuery: '',
        currentUser: mockUser
      }
    })

    expect(wrapper.find('#loginBtn').exists()).toBe(false)
    expect(wrapper.find('#registerBtn').exists()).toBe(false)
    expect(wrapper.find('.user-menu-container').exists()).toBe(true)
    expect(wrapper.find('#userPhone').text()).toBe('13800138000')
  })

  it('搜索输入应该触发事件', async () => {
    const wrapper = mount(Header, {
      props: {
        searchQuery: '',
        currentUser: null
      }
    })

    const input = wrapper.find('input')
    await input.setValue('测试')
    await input.trigger('input')
    await flushPromises()

    const events = wrapper.emitted('update:searchQuery')
    expect(events).toBeTruthy()
    expect(events?.length).toBeGreaterThanOrEqual(1)
  })

  it('清除搜索应该触发事件', async () => {
    const wrapper = mount(Header, {
      props: {
        searchQuery: '测试',
        currentUser: null
      }
    })

    const clearBtn = wrapper.find('.clear-btn')
    await clearBtn.trigger('click')
    await flushPromises()

    expect(wrapper.emitted('update:searchQuery')).toHaveLength(1)
    expect(wrapper.emitted('update:searchQuery')?.[0]).toEqual([''])
    expect(wrapper.emitted('search')).toHaveLength(1)
  })

  it('应该渲染搜索框', () => {
    const wrapper = mount(Header, {
      props: {
        searchQuery: '',
        currentUser: null
      }
    })

    const searchInput = wrapper.find('input')
    expect(searchInput.exists()).toBe(true)
    expect(searchInput.attributes('placeholder')).toBe('搜索剧名、明星、类型...（如：胡歌、悬疑、腾讯）')
  })

  it('主题切换按钮应该存在', () => {
    const wrapper = mount(Header, {
      props: {
        searchQuery: '',
        currentUser: null
      }
    })

    const themeToggle = wrapper.find('#themeToggle')
    expect(themeToggle.exists()).toBe(true)
  })

  it('点击登录按钮应该导航到登录页', async () => {
    const wrapper = mount(Header, {
      props: {
        searchQuery: '',
        currentUser: null
      }
    })

    await wrapper.find('#loginBtn').trigger('click')
    await flushPromises()

    expect(mockPush).toHaveBeenCalledWith({ name: 'Login' })
  })

  it('点击注册按钮应该导航到注册页', async () => {
    const wrapper = mount(Header, {
      props: {
        searchQuery: '',
        currentUser: null
      }
    })

    await wrapper.find('#registerBtn').trigger('click')
    await flushPromises()

    expect(mockPush).toHaveBeenCalledWith({ name: 'Register' })
  })
})
