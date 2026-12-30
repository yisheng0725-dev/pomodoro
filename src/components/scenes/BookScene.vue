<template>
  <!-- 休息時的書籤 -->
  <div v-if="time.isBreakTime" class="bookmark">
    <p>{{ BOOKMARKS[bookmarkIndex] }}</p>

    <v-btn prepend-icon="mdi-bookmark-outline" size="small" variant="text" @click="drawBookmark">
      再抽一張
    </v-btn>
  </div>

  <!-- 專注時正在讀的書 -->
  <div v-else class="reading">
    <div class="reading__pages" :style="{ width: `${time.progress * 100}%` }"></div>
    <span>{{ readingText }}</span>
  </div>

  <h3 class="mt-6 mb-2 text-center">我的書架（{{ books.length }} 本）</h3>

  <div class="shelf">
    <p v-if="books.length === 0" class="shelf__empty">完成一個番茄鐘，書架就會多一本書</p>

    <button
      v-for="book in books"
      :key="book.id"
      :aria-label="book.text"
      :aria-pressed="selected?.id === book.id"
      class="book"
      :class="{ 'book--selected': selected?.id === book.id }"
      :style="getBookStyle(book)"
      type="button"
      @click="selected = selected?.id === book.id ? null : book"
    >
      <span>{{ book.text }}</span>
    </button>
  </div>

  <p class="mt-3 text-center">
    {{ selected ? `《${selected.text}》讀完於 ${formatDate(selected.finishedAt)}` : '點書背看內容' }}
  </p>

  <div class="text-center mt-2">
    <v-btn
      color="primary"
      :disabled="weekBooks.length === 0"
      prepend-icon="mdi-download"
      @click="downloadReadingList(weekBooks, settings.theme.light)"
    >
      本週閱讀清單
    </v-btn>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { BOOKMARKS } from '@/constants/bookmarks'
import { useHistoryStore } from '@/stores/history'
import { useListStore } from '@/stores/list'
import { useSettingsStore } from '@/stores/settings'
import { useTimeStore } from '@/stores/time'
import { formatDate, getWeekStart } from '@/utils/date'
import { downloadReadingList } from '@/utils/readingList'

defineProps({
  counting: Boolean,
})

const history = useHistoryStore()
const list = useListStore()
const settings = useSettingsStore()
const time = useTimeStore()

const COLORS = ['#7a4a3a', '#4f6457', '#b07a45', '#3f5266', '#8c5a5f', '#6d6a45']

const books = computed(() => history.completedRecords)
const weekBooks = computed(() => {
  const start = getWeekStart().getTime()
  return books.value.filter((book) => book.finishedAt >= start)
})
const selected = ref(null)

const readingText = computed(() =>
  list.currentItem
    ? `正在讀《${list.currentItem}》 ${Math.floor(time.progress * 100)}%`
    : '挑一件事，翻開第一頁',
)

// 用 id 決定書的顏色和大小，每次顯示都一樣
const getBookStyle = (book) => ({
  height: `${130 + ((book.id * 17) % 40)}px`,
  width: `${32 + ((book.id * 7) % 12)}px`,
  background: COLORS[book.id % COLORS.length],
})

const bookmarkIndex = ref(Math.floor(Math.random() * BOOKMARKS.length))

// 往後跳隨機張數，不會抽到同一張
const drawBookmark = () => {
  const step = 1 + Math.floor(Math.random() * (BOOKMARKS.length - 1))
  bookmarkIndex.value = (bookmarkIndex.value + step) % BOOKMARKS.length
}

// 每次開始休息都換一張
watch(
  () => time.isBreakTime,
  (isBreak) => {
    if (isBreak) drawBookmark()
  },
)
</script>

<style scoped>
.bookmark {
  max-width: 320px;
  padding: 24px 24px 12px;
  margin: 0 auto;
  text-align: center;
  color: #3d2e26;
  background: #fff8ec;
  border-top: 10px solid #b5764e;
  box-shadow: 0 4px 10px rgb(0 0 0 / 25%);
  transform: rotate(-1deg);
}

.bookmark p {
  margin-bottom: 8px;
  font-size: 1.2rem;
}

.reading {
  position: relative;
  padding: 16px;
  overflow: hidden;
  text-align: center;
  border: 1px solid rgb(var(--v-theme-on-surface), 0.3);
  border-radius: 4px 12px 12px 4px;
}

.reading__pages {
  position: absolute;
  inset: 0 auto 0 0;
  background: rgb(var(--v-theme-margin), 0.35);
  transition: width 1s linear;
}

.reading span {
  position: relative;
  overflow-wrap: anywhere;
}

/* 書太多時左右捲動 */
.shelf {
  display: flex;
  gap: 2px;
  align-items: flex-end;
  min-height: 200px;
  padding: 16px 12px 0;
  overflow-x: auto;
  background: rgb(var(--v-theme-on-surface), 0.08);
  border-bottom: 14px solid #8a6246;
}

.shelf__empty {
  margin: auto;
}

.book {
  flex: none;
  padding: 10px 0;
  overflow: hidden;
  font-family: inherit;
  font-size: 0.85rem;
  cursor: pointer;
  color: #fff6e6;
  writing-mode: vertical-rl;
  border: 0;
  border-radius: 3px 3px 0 0;
  box-shadow:
    inset 0 8px 0 rgb(255 255 255 / 15%),
    inset -3px 0 4px rgb(0 0 0 / 25%);
  transition: transform 0.2s;
}

.book span {
  display: block;
  max-height: 100%;
  margin: 0 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.book:hover,
.book--selected {
  transform: translateY(-10px);
}

@media (prefers-reduced-motion: reduce) {
  .reading__pages,
  .book {
    transition: none;
  }
}
</style>
