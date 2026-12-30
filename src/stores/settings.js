import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { ALARMS } from '@/constants/alarms'
import { THEMES } from '@/constants/themes'

export const useSettingsStore = defineStore(
  'settings',
  () => {
    // 使用者選擇的鈴聲 id
    const selectedAlarmId = ref(1)
    // 使用者選擇的主題 id
    const themeId = ref(THEMES[0].id)
    // 深淺色，system 是跟隨系統
    const appearance = ref('system')

    // 動態取得使用者選擇的鈴聲
    const selectedAlarm = computed(() => {
      return ALARMS.find((alarm) => alarm.id === selectedAlarmId.value)
    })

    // 動態取得使用者選擇的主題，找不到就用第一個
    const theme = computed(() => {
      return THEMES.find((item) => item.id === themeId.value) || THEMES[0]
    })

    return {
      selectedAlarmId,
      themeId,
      appearance,
      selectedAlarm,
      theme,
    }
  },
  {
    persist: {
      key: 'pomodoro-settings',
      pick: ['selectedAlarmId', 'themeId', 'appearance'],
    },
  },
)
