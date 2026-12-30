import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { toDayKey } from '@/utils/date'

// 專注紀錄，郵戳、標本、書架都是用這裡的資料
export const useHistoryStore = defineStore(
  'history',
  () => {
    // completed 是有沒有倒數到最後，按跳過就是 false
    const records = ref([])
    // 累加用的 id
    const id = ref(1)

    const addRecord = (text, completed) => {
      records.value.push({
        id: id.value++,
        text,
        completed,
        finishedAt: Date.now(),
      })
    }

    // 有倒數到最後的紀錄
    const completedRecords = computed(() => records.value.filter((record) => record.completed))

    // 最後一筆紀錄
    const lastRecord = computed(() => records.value.at(-1))

    // 用日期分組 { '2026-01-31': [紀錄, 紀錄] }
    const recordsByDay = computed(() => {
      const days = {}
      for (const record of completedRecords.value) {
        const key = toDayKey(record.finishedAt)
        days[key] ??= []
        days[key].push(record)
      }
      return days
    })

    return {
      records,
      id,
      completedRecords,
      lastRecord,
      recordsByDay,
      addRecord,
    }
  },
  {
    persist: {
      key: 'pomodoro-history',
      pick: ['records', 'id'],
    },
  },
)
