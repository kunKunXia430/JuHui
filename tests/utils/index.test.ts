import { describe, it, expect } from 'vitest'
import { formatPlatform, getNextUpdate, debounce, validatePhone, validatePassword } from '../../src/utils/index.ts'

describe('工具函数测试', () => {
  describe('formatPlatform', () => {
    it('应该正确格式化单个平台', () => {
      expect(formatPlatform('腾讯视频')).toBe('腾讯视频')
    })

    it('应该正确格式化多个平台', () => {
      expect(formatPlatform(['腾讯视频', '爱奇艺', '优酷'])).toBe('腾讯视频、爱奇艺、优酷')
    })
  })

  describe('getNextUpdate', () => {
    it('应该返回已完结', () => {
      const drama = {
        id: 'test',
        title: '测试剧集',
        aliases: [],
        summary: '测试',
        genre: [],
        platform: '腾讯视频',
        rating: 8.0,
        is_ongoing: false,
        current_episode: 10,
        total_episodes: 10,
        episode_length: 45,
        schedule_text: '已完结',
        update_rule: '已完结',
        update_days: [],
        last_updated_at: '2024-01-01',
        poster_url: '',
        actors: []
      }
      expect(getNextUpdate(drama)).toBe('已完结')
    })

    it('应该返回暂无更新计划', () => {
      const drama = {
        id: 'test',
        title: '测试剧集',
        aliases: [],
        summary: '测试',
        genre: [],
        platform: '腾讯视频',
        rating: 8.0,
        is_ongoing: true,
        current_episode: 5,
        total_episodes: 10,
        episode_length: 45,
        schedule_text: '待定',
        update_rule: '待定',
        update_days: [],
        last_updated_at: '2024-01-01',
        poster_url: '',
        actors: []
      }
      expect(getNextUpdate(drama)).toBe('暂无更新计划')
    })
  })

  describe('debounce', () => {
    it('应该正确执行防抖', async () => {
      let count = 0
      const func = () => { count++ }
      const debouncedFunc = debounce(func, 100)

      debouncedFunc()
      debouncedFunc()
      debouncedFunc()

      expect(count).toBe(0)

      await new Promise(resolve => setTimeout(resolve, 150))
      expect(count).toBe(1)
    })
  })

  describe('validatePhone', () => {
    it('应该验证正确的手机号', () => {
      expect(validatePhone('13800138000')).toBe(true)
    })

    it('应该验证错误的手机号', () => {
      expect(validatePhone('1234567890')).toBe(false)
      expect(validatePhone('138001380001')).toBe(false)
      expect(validatePhone('abc')).toBe(false)
    })
  })

  describe('validatePassword', () => {
    it('应该验证正确的密码', () => {
      expect(validatePassword('123456')).toBe(true)
      expect(validatePassword('12345678901234567890')).toBe(true)
    })

    it('应该验证错误的密码', () => {
      expect(validatePassword('12345')).toBe(false)
      expect(validatePassword('123456789012345678901')).toBe(false)
    })
  })
})
