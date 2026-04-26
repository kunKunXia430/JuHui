import { describe, it, expect } from 'vitest'
import { getNextUpdate } from '../../src/utils/index.ts'

describe('getNextUpdate 测试', () => {
  it('应该返回已完结', () => {
    const drama = {
      id: 'test',
      title: '测试剧集',
      is_ongoing: false,
      update_days: []
    }
    expect(getNextUpdate(drama)).toBe('已完结')
  })

  it('应该返回暂无更新计划', () => {
    const drama = {
      id: 'test',
      title: '测试剧集',
      is_ongoing: true,
      update_days: []
    }
    expect(getNextUpdate(drama)).toBe('暂无更新计划')
  })
})
