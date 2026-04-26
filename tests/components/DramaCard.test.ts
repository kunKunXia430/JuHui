import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import DramaCard from '../../src/components/DramaCard.vue'
import type { Drama } from '../../src/types'

const mockPush = vi.fn()

vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: mockPush
  })
}))

describe('DramaCard 组件测试', () => {
  const mockDrama: Drama = {
    id: 'drama_001',
    title: '庆余年2',
    aliases: ['庆余年第二季', 'Qing Yu Nian 2'],
    summary: '范闲与北齐小皇帝战豆豆、范闲与母亲叶轻眉的故事',
    genre: ['古装', '权谋', '武侠'],
    platform: ['腾讯视频'],
    rating: 9.2,
    is_ongoing: true,
    current_episode: 12,
    total_episodes: 36,
    episode_length: 45,
    schedule_text: '首更6集，每周六更新3集',
    update_rule: '每周六更新3集',
    update_days: [6],
    last_updated_at: '2026-04-24',
    poster_url: '/images/qingyunian2.jpg',
    actors: ['张若昀', '李沁', '陈道明', '吴刚']
  }

  beforeEach(() => {
    mockPush.mockClear()
  })

  it('应该正确渲染剧集信息', () => {
    const wrapper = mount(DramaCard, {
      props: {
        drama: mockDrama
      }
    })

    expect(wrapper.find('.drama-title').text()).toBe('庆余年2')
    expect(wrapper.find('.drama-summary').text()).toBe('范闲与北齐小皇帝战豆豆、范闲与母亲叶轻眉的故事')
    expect(wrapper.find('.rating').text()).toBe('9.2分')
    expect(wrapper.find('.status').text()).toBe('更新中')
  })

  it('应该渲染正确的类型标签', () => {
    const wrapper = mount(DramaCard, {
      props: {
        drama: mockDrama
      }
    })

    const tags = wrapper.findAll('.drama-tag')
    expect(tags.length).toBe(3)
    expect(tags[0].text()).toBe('古装')
    expect(tags[1].text()).toBe('权谋')
    expect(tags[2].text()).toBe('武侠')
  })

  it('应该渲染海报图片', () => {
    const wrapper = mount(DramaCard, {
      props: {
        drama: mockDrama
      }
    })

    const img = wrapper.find('.drama-poster')
    expect(img.attributes('src')).toBe('/images/qingyunian2.jpg')
    expect(img.attributes('alt')).toBe('庆余年2')
  })

  it('点击卡片应该触发导航', async () => {
    const wrapper = mount(DramaCard, {
      props: {
        drama: mockDrama
      }
    })

    await wrapper.trigger('click')
    await flushPromises()

    expect(mockPush).toHaveBeenCalledWith({
      name: 'DramaDetail',
      params: { id: 'drama_001' }
    })
  })

  it('应该渲染已完结状态', () => {
    const finishedDrama = {
      ...mockDrama,
      is_ongoing: false
    }

    const wrapper = mount(DramaCard, {
      props: {
        drama: finishedDrama
      }
    })

    expect(wrapper.find('.status').text()).toBe('已完结')
  })
})
