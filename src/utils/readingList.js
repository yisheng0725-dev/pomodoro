import { formatDate, getWeekStart } from '@/utils/date'

const MAX_BOOKS = 12

// 文字太長時用 … 結尾
const fitText = (context, text, width) => {
  if (context.measureText(text).width <= width) return text
  let result = text
  while (result && context.measureText(`${result}…`).width > width) {
    result = result.slice(0, -1)
  }
  return `${result}…`
}

// 把本週的紀錄畫成圖片並下載
export const downloadReadingList = async (records, colors) => {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  const context = canvas.getContext('2d')
  const books = records.slice(0, MAX_BOOKS)
  const font = (size) => `${size}px Huninn, sans-serif`

  // 字體是分段下載的，畫之前要先載入用到的字
  const allText = `本週閱讀清單共讀完本還有.…～0123456789${books.map((book) => book.text).join('')}`
  await document.fonts.load(font(40), allText).catch(() => {})

  context.fillStyle = colors.surface
  context.fillRect(0, 0, 1080, 1350)
  context.strokeStyle = colors.primary
  context.lineWidth = 6
  context.strokeRect(40, 40, 1000, 1270)

  context.fillStyle = colors.primary
  context.textAlign = 'center'
  context.font = font(72)
  context.fillText('本週閱讀清單', 540, 170)
  context.fillStyle = colors['on-surface']
  context.font = font(32)
  context.fillText(`${formatDate(getWeekStart())} ～ ${formatDate(Date.now())}`, 540, 230)

  context.textAlign = 'left'
  for (const [i, book] of books.entries()) {
    const y = 330 + i * 72
    context.fillStyle = colors.margin
    context.fillRect(110, y - 34, 14, 44)
    context.fillStyle = colors['on-surface']
    context.font = font(38)
    context.fillText(fitText(context, book.text, 640), 150, y)
    context.font = font(26)
    context.fillText(formatDate(book.finishedAt), 820, y)
  }

  const more = records.length - books.length
  context.textAlign = 'center'
  context.font = font(36)
  context.fillText(
    `共讀完 ${records.length} 本${more > 0 ? `，還有 ${more} 本` : ''}`,
    540,
    1250,
  )

  const blob = await new Promise((resolve) => canvas.toBlob(resolve))
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `本週閱讀清單-${formatDate(Date.now())}.png`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
