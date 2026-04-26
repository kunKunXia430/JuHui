import { formatPlatform, getNextUpdate, debounce, validatePhone, validatePassword } from './src/utils/index.ts'

console.log('测试导入：')
console.log('formatPlatform:', typeof formatPlatform)
console.log('getNextUpdate:', typeof getNextUpdate)
console.log('debounce:', typeof debounce)
console.log('validatePhone:', typeof validatePhone)
console.log('validatePassword:', typeof validatePassword)

// 测试功能
console.log('\n测试功能：')
console.log('formatPlatform:', formatPlatform(['腾讯视频', '爱奇艺']))
console.log('validatePhone:', validatePhone('13800138000'))
console.log('validatePassword:', validatePassword('123456'))
