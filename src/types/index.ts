export interface Drama {
  id: string
  title: string
  aliases: string[]
  summary: string
  genre: string[]
  platform: string | string[]
  rating: number
  is_ongoing: boolean
  current_episode: number
  total_episodes: number
  episode_length: number
  schedule_text: string
  update_rule: string
  update_days: number[]
  last_updated_at: string
  poster_url: string
  actors: string[]
}

export interface User {
  phone: string
  password: string
}

export interface UpdateStatus {
  type: 'updating' | 'soon' | 'waiting'
  text: string
  timeHint: string
}

export interface DramaFilters {
  genre: string
  platform: string
  rating: number
}
