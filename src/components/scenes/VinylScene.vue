<template>
  <svg class="player" viewBox="0 0 400 260">
    <!-- 目前事項的唱片封面 -->
    <g transform="translate(8 60) rotate(-4)">
      <rect :fill="cover.colors[0]" height="120" width="120" />

      <template v-if="cover.shape === 0">
        <circle v-for="r in [50, 35, 20]" :key="r" cx="60" cy="60" fill="none" :r="r" :stroke="cover.colors[1]" stroke-width="7" />
      </template>

      <template v-else-if="cover.shape === 1">
        <rect v-for="x in [12, 38, 64, 90]" :key="x" :fill="cover.colors[1]" :height="30 + x * 0.7" width="17" :x="x" :y="90 - x * 0.7" />
      </template>

      <template v-else>
        <circle cx="76" cy="44" :fill="cover.colors[1]" r="24" />
        <path d="M0 120 L42 62 L70 94 L88 76 L120 120z" :fill="cover.colors[1]" opacity="0.7" />
      </template>
    </g>

    <rect fill="#8a5a3c" height="250" rx="12" width="280" x="112" y="5" />

    <!-- 唱片，還沒開始時可以轉動調整專注時間 -->
    <g
      ref="disc"
      :class="{ 'disc--editable': editable }"
      @pointercancel="stopDrag"
      @pointerdown="startDrag"
      @pointermove="onDrag"
      @pointerup="stopDrag"
    >
      <g :transform="`rotate(${discAngle} 232 130)`">
        <g class="disc" :class="{ 'disc--playing': counting }">
          <circle cx="232" cy="130" fill="#1d1a20" r="108" />

          <circle
            v-for="r in [98, 88, 78, 68, 58]"
            :key="r"
            cx="232"
            cy="130"
            fill="none"
            :r="r"
            stroke="#3a353f"
          />

          <path d="M232 30 A100 100 0 0 1 300 57 L262 99 A42 42 0 0 0 232 88z" fill="#fff" opacity="0.1" />
          <circle cx="232" cy="130" :fill="cover.colors[0]" r="38" />
          <path d="M232 96 v18" :stroke="cover.colors[1]" stroke-linecap="round" stroke-width="5" />
          <circle cx="232" cy="130" fill="#f4e6d2" r="5" />
        </g>
      </g>
    </g>

    <!-- 唱臂，播放時落下，隨進度往中間移動 -->
    <g class="arm" :style="{ transform: `rotate(${armAngle}deg)` }">
      <path d="M366 40 V150 L350 176" fill="none" stroke="#e6dcd0" stroke-linejoin="round" stroke-width="6" />
      <rect fill="#2f2a35" height="20" rx="2" transform="rotate(32 348 180)" width="13" x="341" y="170" />
    </g>

    <circle cx="366" cy="40" fill="#cbbfb0" r="14" />
  </svg>

  <p class="text-center">{{ stateText }}</p>
  <focus-slider class="mt-2" />
</template>

<script setup>
import { computed, ref, useTemplateRef } from 'vue'
import FocusSlider from '@/components/FocusSlider.vue'
import { useListStore } from '@/stores/list'
import { useTimeStore } from '@/stores/time'

const props = defineProps({
  counting: Boolean,
})

const list = useListStore()
const time = useTimeStore()

const COVERS = [
  ['#b4482f', '#f4d6a0'],
  ['#3f6470', '#f0c987'],
  ['#d79a3c', '#5a3130'],
  ['#5d4a68', '#e8a88f'],
  ['#6b7d56', '#f3e3c0'],
]

// 轉動幾度等於一分鐘
const DEGREES_PER_MINUTE = 12
const MIN_MINUTES = 5
const MAX_MINUTES = 60

// 正在做的事項，還沒開始就用下一個
const title = computed(() => list.currentItem || list.items[0]?.text || '')

// 用文字算出封面，同樣的事項封面都一樣
const cover = computed(() => {
  let hash = 0
  for (const char of title.value) {
    hash = (hash * 31 + char.codePointAt(0)) % 9973
  }
  return { colors: COVERS[hash % COVERS.length], shape: hash % 3 }
})

const armAngle = computed(() => (props.counting ? 14 + time.progress * 18 : 0))

const stateText = computed(() => {
  if (props.counting) return `正在播放：${title.value}`
  if (list.currentItem) return `暫停播放：${title.value}`
  if (time.isBreakTime) return '換面休息'
  return title.value ? `下一張：${title.value}，轉動唱片調整時間` : '還沒有唱片，先新增事項'
})

const editable = computed(() => list.currentItem.length === 0 && !time.isBreakTime)
const minutes = computed(() => Math.round(time.focusTime / 60))
const discAngle = computed(() => (editable.value ? minutes.value * DEGREES_PER_MINUTE : 0))

const disc = useTemplateRef('disc')
const dragging = ref(false)
let lastAngle = 0
// 累積轉動的分鐘數，有小數
let draggedMinutes = 0

const getAngle = (event) => {
  const rect = disc.value.getBoundingClientRect()
  const x = event.clientX - (rect.left + rect.width / 2)
  const y = event.clientY - (rect.top + rect.height / 2)
  return (Math.atan2(y, x) * 180) / Math.PI
}

const startDrag = (event) => {
  if (!editable.value) return
  disc.value.setPointerCapture(event.pointerId)
  dragging.value = true
  lastAngle = getAngle(event)
  draggedMinutes = minutes.value
}

const onDrag = (event) => {
  if (!dragging.value || !editable.value) return
  const angle = getAngle(event)
  // 換算成 -180 ~ 180，避免經過左側時跳一整圈
  const delta = ((angle - lastAngle + 540) % 360) - 180
  lastAngle = angle
  draggedMinutes = Math.min(
    MAX_MINUTES,
    Math.max(MIN_MINUTES, draggedMinutes + delta / DEGREES_PER_MINUTE),
  )
  const next = Math.round(draggedMinutes)
  if (next !== minutes.value) time.setFocusMinutes(next)
}

const stopDrag = () => {
  dragging.value = false
}
</script>

<style scoped>
.player {
  display: block;
  width: 100%;
}

.disc--editable {
  cursor: grab;
  /* 手機上轉唱片時不要捲動頁面 */
  touch-action: none;
}

.disc--editable:active {
  cursor: grabbing;
}

.disc {
  transform-origin: 232px 130px;
  animation: spin 4s linear infinite paused;
}

.disc--playing {
  animation-play-state: running;
}

.arm {
  pointer-events: none;
  transform-origin: 366px 40px;
  transition: transform 0.8s ease;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .disc {
    animation: none;
  }

  .arm {
    transition: none;
  }
}
</style>
