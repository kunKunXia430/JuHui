import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useDramaStore } from '../../src/store/drama'

describe('Drama Store 测试', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('应该正确初始化收藏列表', () => {
    const dramaStore = useDramaStore()
    expect(dramaStore.favorites).toEqual([])
  })

  it('应该正确添加收藏', () => {
    const dramaStore = useDramaStore()
    dramaStore.toggleFavorite('drama_001')

    expect(dramaStore.favorites).toContain('drama_001')
    expect(dramaStore.isFavorite('drama_001')).toBe(true)
  })

  it('应该正确移除收藏', () => {
    const dramaStore = useDramaStore()
    dramaStore.toggleFavorite('drama_001')
    dramaStore.toggleFavorite('drama_001')

    expect(dramaStore.favorites).not.toContain('drama_001')
    expect(dramaStore.isFavorite('drama_001')).toBe(false)
  })

  it('应该正确初始化追更列表', () => {
    const dramaStore = useDramaStore()
    expect(dramaStore.watchlist).toEqual([])
  })

  it('应该正确添加追更', () => {
    const dramaStore = useDramaStore()
    dramaStore.toggleWatchlist('drama_002')

    expect(dramaStore.watchlist).toContain('drama_002')
    expect(dramaStore.isInWatchlist('drama_002')).toBe(true)
  })

  it('应该正确移除追更', () => {
    const dramaStore = useDramaStore()
    dramaStore.toggleWatchlist('drama_002')
    dramaStore.toggleWatchlist('drama_002')

    expect(dramaStore.watchlist).not.toContain('drama_002')
    expect(dramaStore.isInWatchlist('drama_002')).toBe(false)
  })

  it('应该正确添加评分', () => {
    const dramaStore = useDramaStore()
    const ratingData = {
      userPhone: '13800138000',
      score: 9.0,
      comment: '很好看',
      timestamp: new Date().toISOString()
    }

    dramaStore.addRating('drama_001', ratingData)
    const ratings = dramaStore.getDramaRatings('drama_001')

    expect(ratings.length).toBe(1)
    expect(ratings[0].score).toBe(9.0)
  })

  it('应该正确更新已有评分', () => {
    const dramaStore = useDramaStore()
    const ratingData1 = {
      userPhone: '13800138000',
      score: 8.0,
      comment: '不错',
      timestamp: new Date().toISOString()
    }
    const ratingData2 = {
      userPhone: '13800138000',
      score: 9.0,
      comment: '非常好看',
      timestamp: new Date().toISOString()
    }

    dramaStore.addRating('drama_001', ratingData1)
    dramaStore.addRating('drama_001', ratingData2)

    const ratings = dramaStore.getDramaRatings('drama_001')
    expect(ratings.length).toBe(1)
    expect(ratings[0].score).toBe(9.0)
  })

  it('应该正确保存笔记', () => {
    const dramaStore = useDramaStore()
    dramaStore.saveNote('13800138000', 'drama_001', '这是我的笔记')

    const note = dramaStore.getNote('13800138000', 'drama_001')
    expect(note).toBe('这是我的笔记')
  })

  it('应该正确删除笔记', () => {
    const dramaStore = useDramaStore()
    dramaStore.saveNote('13800138000', 'drama_001', '这是我的笔记')
    dramaStore.saveNote('13800138000', 'drama_001', '')

    const note = dramaStore.getNote('13800138000', 'drama_001')
    expect(note).toBe('')
  })

  it('应该正确添加观看历史', () => {
    const dramaStore = useDramaStore()
    dramaStore.addToWatchHistory('drama_001', '13800138000')

    const history = dramaStore.getWatchHistory('13800138000')
    expect(history.length).toBeGreaterThan(0)
    expect(history[0].id).toBe('drama_001')
  })

  it('应该正确添加讨论', () => {
    const dramaStore = useDramaStore()
    const discussionData = {
      userPhone: '13800138000',
      content: '这部戏真好看',
      timestamp: new Date().toISOString()
    }

    dramaStore.addDiscussion('drama_001', discussionData)
    const discussions = dramaStore.getDramaDiscussions('drama_001')

    expect(discussions.length).toBe(1)
    expect(discussions[0].content).toBe('这部戏真好看')
  })

  it('应该正确删除讨论', () => {
    const dramaStore = useDramaStore()
    const discussionData = {
      userPhone: '13800138000',
      content: '这部戏真好看',
      timestamp: new Date().toISOString()
    }

    dramaStore.addDiscussion('drama_001', discussionData)
    dramaStore.deleteDiscussion('drama_001', 0)

    const discussions = dramaStore.getDramaDiscussions('drama_001')
    expect(discussions.length).toBe(0)
  })

  it('应该正确获取推荐剧集', () => {
    const dramaStore = useDramaStore()
    const recommendations = dramaStore.getRecommendations(['drama_001'])

    expect(recommendations.length).toBeLessThanOrEqual(6)
  })
})
