import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useTimeStore = defineStore(
  'time',
  () => {
    const TIME = Number(import.meta.env.VITE_TIME)
    const TIME_BREAK = Number(import.meta.env.VITE_TIME_BREAK)

    const timeLeft = ref(TIME)
    const isBreakTime = ref(false)
    // 使用者自訂的專注秒數，沒有自訂就是 null
    const customTime = ref(null)

    // 專注秒數
    const focusTime = computed(() => customTime.value ?? TIME)

    // 目前這一輪的總秒數
    const duration = computed(() => (isBreakTime.value ? TIME_BREAK : focusTime.value))

    // 目前這一輪的進度 0 ~ 1
    const progress = computed(() =>
      Math.min(1, Math.max(0, 1 - timeLeft.value / duration.value)),
    )

    // 修改專注時間，並重設倒數
    const setFocusMinutes = (minutes) => {
      customTime.value = minutes * 60
      resetTimeLeft()
    }

    // 用傳入的結束時間重新計算剩餘秒數
    const updateTimeLeft = (endTime) => {
      // 結束時間毫秒 - 目前毫秒 = 剩餘毫秒數
      // 剩餘毫秒數 / 1000 = 剩餘秒數 (有小數點)
      // 剩餘秒數 (有小數點) --> 無條件進位 (無小數點) --> 跟 0 比，取大的，避免變成負數
      timeLeft.value = Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
    }

    const resetTimeLeft = () => {
      timeLeft.value = duration.value
    }

    const toggleBreak = () => {
      isBreakTime.value = !isBreakTime.value
    }

    return {
      timeLeft,
      isBreakTime,
      customTime,
      focusTime,
      progress,
      setFocusMinutes,
      updateTimeLeft,
      resetTimeLeft,
      toggleBreak,
    }
  },
  {
    persist: {
      key: 'pomodoro-time',
      pick: ['timeLeft', 'isBreakTime', 'customTime'],
    },
  },
)
