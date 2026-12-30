<template>
  <div class="card">
    <div class="d-flex align-center justify-space-between">
      <v-btn aria-label="上個月" icon="mdi-chevron-left" variant="text" @click="moveMonth(-1)" />
      <strong>{{ month.getFullYear() }} 年 {{ month.getMonth() + 1 }} 月</strong>
      <v-btn aria-label="下個月" icon="mdi-chevron-right" variant="text" @click="moveMonth(1)" />
    </div>

    <div class="calendar">
      <span v-for="name in '一二三四五六日'" :key="name" class="calendar__week">{{ name }}</span>
      <span v-for="blank in blanks" :key="`blank-${blank}`"></span>

      <button
        v-for="day in days"
        :key="day.key"
        :aria-label="`${day.key}，完成 ${day.count} 個`"
        :aria-pressed="selectedKey === day.key"
        class="calendar__day"
        :class="{
          'calendar__day--stamped': day.count > 0,
          'calendar__day--selected': selectedKey === day.key,
        }"
        type="button"
        @click="selectedKey = day.key"
      >
        {{ day.date }}
      </button>
    </div>

    <p class="mt-3">
      <strong>{{ selectedKey.replaceAll('-', '.') }}</strong>
      {{ selectedRecords.length > 0 ? `寄出 ${selectedRecords.length} 封信` : '還沒有郵戳' }}
    </p>

    <ul class="ps-6">
      <li v-for="record in selectedRecords" :key="record.id">{{ record.text }}</li>
    </ul>

    <!-- 完成時蓋下的郵戳 -->
    <post-mark v-if="fresh" :key="fresh.id" class="fresh" :date="fresh.finishedAt" />
  </div>

  <h3 class="mt-6 mb-2 text-center">集郵冊（{{ stamps.length }} 張）</h3>
  <p v-if="stamps.length === 0" class="text-center">完成今天的第一個番茄鐘，就會收到郵票</p>

  <div v-else class="album">
    <button
      v-for="stamp in stamps"
      :key="stamp.key"
      class="stamp"
      :style="{ '--stamp-color': stamp.color }"
      type="button"
      @click="showDay(stamp.key)"
    >
      <v-icon :icon="stamp.icon" size="32" />
      <span>{{ stamp.name }}</span>
      <small>{{ stamp.key.slice(5).replace('-', '.') }}</small>
    </button>
  </div>
</template>

<script setup>
import { computed, onUnmounted, ref, watch } from 'vue'
import PostMark from '@/components/PostMark.vue'
import { useHistoryStore } from '@/stores/history'
import { toDayKey } from '@/utils/date'

const history = useHistoryStore()

const DESIGNS = [
  { name: '早晨咖啡', icon: 'mdi-coffee', color: '#8b5e3c' },
  { name: '窗邊的貓', icon: 'mdi-cat', color: '#3f5d7d' },
  { name: '雨天', icon: 'mdi-umbrella', color: '#5b7f8c' },
  { name: '舊書', icon: 'mdi-book-open-variant', color: '#a63d3d' },
  { name: '落葉', icon: 'mdi-leaf', color: '#6f7d45' },
  { name: '月光', icon: 'mdi-moon-waning-crescent', color: '#514a73' },
  { name: '單車', icon: 'mdi-bicycle', color: '#b06a35' },
  { name: '遠山', icon: 'mdi-image-filter-hdr', color: '#4a6f62' },
]

const today = new Date()
// 顯示月份的第一天
const month = ref(new Date(today.getFullYear(), today.getMonth(), 1))
const selectedKey = ref(toDayKey(today))

const moveMonth = (amount) => {
  month.value = new Date(month.value.getFullYear(), month.value.getMonth() + amount, 1)
}

const showDay = (key) => {
  const [year, monthNumber] = key.split('-').map(Number)
  month.value = new Date(year, monthNumber - 1, 1)
  selectedKey.value = key
}

// 一號前面要空幾格，星期一開始
const blanks = computed(() => (month.value.getDay() + 6) % 7)

const days = computed(() => {
  const year = month.value.getFullYear()
  const index = month.value.getMonth()
  const total = new Date(year, index + 1, 0).getDate()
  return Array.from({ length: total }, (_, i) => {
    const key = toDayKey(new Date(year, index, i + 1))
    return { key, date: i + 1, count: history.recordsByDay[key]?.length || 0 }
  })
})

const selectedRecords = computed(() => history.recordsByDay[selectedKey.value] || [])

// 每個有完成的日期一張郵票
const stamps = computed(() =>
  Object.keys(history.recordsByDay)
    .toSorted()
    .map((key, i) => ({ key, ...DESIGNS[i % DESIGNS.length] })),
)

// 剛完成的紀錄，顯示幾秒郵戳動畫
const fresh = ref(null)
let freshTimer

watch(
  () => history.completedRecords.length,
  () => {
    fresh.value = history.completedRecords.at(-1)
    showDay(toDayKey(fresh.value.finishedAt))
    clearTimeout(freshTimer)
    freshTimer = setTimeout(() => {
      fresh.value = null
    }, 4000)
  },
)

onUnmounted(() => clearTimeout(freshTimer))
</script>

<style scoped>
.card {
  position: relative;
  padding: 8px 16px 16px;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgb(var(--v-theme-on-surface), 0.3);
}

.calendar {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  text-align: center;
}

.calendar__week {
  font-size: 0.8rem;
}

.calendar__day {
  min-width: 0;
  height: 40px;
  padding: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 50%;
}

.calendar__day--selected {
  background: rgb(var(--v-theme-on-surface), 0.12);
}

/* 有完成的日子蓋上圓形郵戳 */
.calendar__day--stamped {
  color: rgb(var(--v-theme-primary));
  border: 3px double;
  transform: rotate(-10deg);
}

.fresh {
  position: absolute;
  top: 25%;
  left: 10%;
  width: 80%;
  color: rgb(var(--v-theme-primary));
  pointer-events: none;
  animation: stamp 0.35s ease-in;
}

@keyframes stamp {
  from {
    opacity: 0;
    transform: rotate(-12deg) scale(2.5);
  }
}

.album {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  max-height: 280px;
  padding: 8px;
  overflow-y: auto;
}

/* 圓點邊框做出郵票的齒孔 */
.stamp {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 84px;
  height: 104px;
  padding: 0;
  font-family: inherit;
  font-size: 0.75rem;
  cursor: pointer;
  color: #fff;
  background: var(--stamp-color);
  border: 5px dotted rgb(var(--v-theme-surface));
  transition: transform 0.2s;
}

.stamp:hover {
  transform: rotate(-4deg) scale(1.08);
}

@media (prefers-reduced-motion: reduce) {
  .fresh {
    animation: none;
  }

  .stamp {
    transition: none;
  }
}
</style>
