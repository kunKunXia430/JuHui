export const getNextUpdate = (drama) => {
  if (!drama) {
    return '已完结'
  }

  if (!drama.is_ongoing) {
    return '已完结'
  }

  if (!drama.update_days || drama.update_days.length === 0) {
    return '暂无更新计划'
  }

  const today = new Date().getDay()
  let nextDay = -1
  for (let i = 1; i <= 7; i++) {
    const day = (today + i) % 7
    if (drama.update_days.includes(day)) {
      nextDay = day
      break
    }
  }

  if (nextDay === -1) {
    return '暂无更新计划'
  }

  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return days[nextDay]
}
