<template>
  <v-container>
    <v-row>
      <!-- 左邊：代辦事項，手機版排在倒數下面 -->
      <v-col cols="12" md="5" order="2" order-md="1">
        <h2 class="text-center">代辦事項</h2>

        <note-board v-if="hasCurrentTodo || list.items.length > 0">
          <!-- 目前事項已經從未完成取出，沒有 id，固定用 0 -->
          <sticky-note v-if="hasCurrentTodo" :id="0">
            <v-chip class="mb-2" color="primary" size="small" variant="flat">進行中</v-chip>
            <div>{{ list.currentItem }}</div>
          </sticky-note>

          <sticky-note v-for="item in list.items" :id="item.id" :key="item.id">
            {{ item.text }}
          </sticky-note>
        </note-board>

        <div v-else class="text-center mt-4">
          <p class="mb-4">沒有事項</p>
          <v-btn prepend-icon="mdi-plus" to="/list">新增事項</v-btn>
        </div>
      </v-col>

      <!-- 右邊：倒數 -->
      <v-col cols="12" md="7" order="1" order-md="2">
        <v-row class="timer">
          <v-col class="d-flex justify-center" cols="12">
            <digit-number
              v-for="(text, idx) in timeLeftText"
              :key="idx"
              class="digit"
              color="rgb(var(--v-theme-digit))"
              :data="text"
            ></digit-number>
          </v-col>

          <v-col class="text-center" cols="12">
            <h1>{{ list.currentItem || '沒有事項' }}</h1>
          </v-col>

          <v-col class="text-center" cols="12">
            <!--
              開始按鈕停用條件
              1. 倒數中
              2. 沒有目前事項也沒有未完成事項
            -->
            <v-btn
              class="control"
              :class="`control--${settings.theme.id}`"
              color="primary"
              :disabled="
                status === STATUS.COUNTING || (list.currentItem.length === 0 && list.items.length === 0)
              "
              prepend-icon="mdi-play"
              stacked
              @click="onStartClick"
            >開始</v-btn>
            <!--
              暫停按鈕停用條件
              1. 不是倒數中，因為只有倒數中才能暫停
            -->
            <v-btn
              class="control"
              :class="`control--${settings.theme.id}`"
              color="primary"
              :disabled="status !== STATUS.COUNTING"
              prepend-icon="mdi-pause"
              stacked
              @click="onPauseClick"
            >暫停</v-btn>
            <!--
              跳過按鈕停用條件
              1. 目前沒有事項，因為有事項才能跳過
            -->
            <v-btn
              class="control"
              :class="`control--${settings.theme.id}`"
              color="primary"
              :disabled="list.currentItem.length === 0"
              prepend-icon="mdi-skip-next"
              stacked
              @click="finish(false)"
            >跳過</v-btn>
          </v-col>

          <v-col cols="12">
            <theme-scene :counting="status === STATUS.COUNTING" />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useWebNotification } from '@vueuse/core'
import { computed, onUnmounted, ref } from 'vue'
import DigitNumber from '@/components/DigitNumber.vue'
import NoteBoard from '@/components/NoteBoard.vue'
import StickyNote from '@/components/StickyNote.vue'
import ThemeScene from '@/components/ThemeScene.vue'
import { useHistoryStore } from '@/stores/history'
import { useListStore } from '@/stores/list'
import { useSettingsStore } from '@/stores/settings'
import { useTimeStore } from '@/stores/time'

const history = useHistoryStore()
const list = useListStore()
const settings = useSettingsStore()
const time = useTimeStore()

// 倒數狀態碼
const STATUS = {
  STOP: 0,
  COUNTING: 1,
  PAUSE: 2,
}
// 目前倒數狀態
const status = ref(STATUS.STOP)
// 計時器
let timer

// 有正在做的代辦事項，休息不算
const hasCurrentTodo = computed(() => list.currentItem.length > 0 && !time.isBreakTime)

// 倒數時間文字
const timeLeftText = computed(() => {
  const m = Math.floor(time.timeLeft / 60)
    .toString()
    .padStart(2, '0')
  const s = (time.timeLeft % 60).toString().padStart(2, '0')
  return m + ':' + s
})

const { show } = useWebNotification({
  title: '事項完成',
  icon: new URL('@/assets/icon.png', import.meta.url).href,
})

// 點開始按鈕時
const onStartClick = () => {
  startTimer()
}

// 開始倒數
const startTimer = () => {
  // 有兩種狀況
  // 1. 停止開始
  // 2. 暫停繼續
  // 停止開始的時候，要去把未完成的第一項變成目前事項
  // 如果是休息時間，就用休息當目前事項
  if (status.value === STATUS.STOP && list.currentItem === '') {
    if (time.isBreakTime) {
      list.startBreak()
    } else {
      list.startNextItem()
    }
  }

  status.value = STATUS.COUNTING

  // 計算結束時間
  // Date.now() 取得 1970/1/1 00:00 到目前的毫秒數
  // 結束時間 = 目前毫秒數 + 倒數剩餘毫秒數 = 目前毫秒數 + 剩餘秒數 * 1000
  const endTime = Date.now() + time.timeLeft * 1000

  timer = setInterval(() => {
    time.updateTimeLeft(endTime)
    if (time.timeLeft <= 0) {
      finish(true)
    }
  }, 250)
}

// completed 是有沒有倒數到最後，按跳過是 false
const finish = (completed) => {
  clearInterval(timer)
  status.value = STATUS.STOP

  const audio = new Audio()
  audio.src = settings.selectedAlarm.file
  audio.play()

  show({ body: list.currentItem })

  // 休息不用放入已完成
  if (!time.isBreakTime) {
    list.finishCurrentItem()
    history.addRecord(list.currentItem, completed)
  }
  list.clearCurrentItem()

  // 休息完一定要繼續事項
  // 工作完還有未完成才需要休息
  if (time.isBreakTime || list.items.length > 0) {
    time.toggleBreak()
  }
  time.resetTimeLeft()

  // 如果還有未完成事項，繼續倒數
  if (list.items.length > 0) {
    startTimer()
  }
}

const onPauseClick = () => {
  clearInterval(timer)
  status.value = STATUS.PAUSE
}
</script>

<style scoped>
/* 螢幕太窄時讓數字縮小，不要超出畫面 */
.digit {
  min-width: 0;
  /* 像用筆寫在紙上，不要陰影 */
  filter: none;
}

/* 代辦事項很多時，往下捲動仍看得到倒數 */
@media (min-width: 840px) {
  .timer {
    position: sticky;
    top: 88px;
  }
}

/* 控制按鈕，預設是手繪墨線框，按下去會像紙片被壓下 */
.control {
  width: 88px;
  height: 76px;
  margin: 0 8px;
  border: 2px solid rgb(var(--v-theme-on-surface));
  border-radius: 28px 10px 24px 12px / 12px 26px 10px 28px;
  box-shadow: 3px 4px 0 rgb(var(--v-theme-on-surface), 0.35);
  transition:
    transform 0.15s,
    box-shadow 0.15s;
}

.control:hover {
  transform: translateY(-3px) rotate(-1.5deg);
}

.control:active {
  box-shadow: none;
  transform: translate(3px, 4px);
}

/* 郵戳手帳：郵票齒孔 */
.control--stamp {
  border: 5px dotted rgb(var(--v-theme-surface));
  border-radius: 0;
  box-shadow: none;
}

/* 植物標本冊：葉子 */
.control--plant {
  border-radius: 4px 40px;
}

/* 獨立書店：書籤，下方有缺角 */
.control--book {
  height: 96px;
  padding-bottom: 20px;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%);
  border: 0;
  border-top: 6px solid rgb(var(--v-theme-margin));
  border-radius: 0;
  box-shadow: none;
}

/* 黑膠唱片行：唱片溝紋 */
.control--vinyl {
  width: 84px;
  height: 84px;
  background-image: repeating-radial-gradient(
    circle,
    transparent 0 5px,
    rgb(var(--v-theme-on-primary), 0.14) 5px 6px
  );
  border-radius: 50%;
}

/* 手機上三個按鈕要排在同一列 */
@media (max-width: 599px) {
  .control {
    width: 76px;
    margin: 0 4px;
  }

  .control--vinyl {
    height: 76px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .control {
    transition: none;
  }
}
</style>

<route lang="yaml">
meta:
  title: 首頁
</route>
