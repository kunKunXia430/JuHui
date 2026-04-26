import { createPinia } from 'pinia'

const pinia = createPinia()

export default pinia

export { useUserStore } from './user'
export { useDramaStore } from './drama'
export { useUIStore } from './ui'
