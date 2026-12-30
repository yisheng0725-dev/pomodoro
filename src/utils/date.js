const pad = (number) => number.toString().padStart(2, '0')

// 用本地時間產生 2026-01-31，拿來判斷是不是同一天
export const toDayKey = (value) => {
  const date = new Date(value)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

// 顯示用的日期 2026.01.31
export const formatDate = (value) => toDayKey(value).replaceAll('-', '.')

// 這週星期一的 00:00
export const getWeekStart = (value = Date.now()) => {
  const date = new Date(value)
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7))
  return date
}
