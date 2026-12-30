<template>
  <svg class="window" viewBox="0 0 400 270">
    <defs>
      <linearGradient id="window-sky" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" :stop-color="sky[0]" />
        <stop offset="1" :stop-color="sky[1]" />
      </linearGradient>

      <clipPath id="window-glass">
        <rect height="180" rx="4" width="230" x="30" y="20" />
      </clipPath>
    </defs>

    <!-- 窗戶，點了換天氣 -->
    <g
      :aria-label="`窗外是${weather.name}，點擊換天氣`"
      class="clickable"
      role="button"
      tabindex="0"
      @click="nextWeather"
      @keydown.enter="nextWeather"
      @keydown.space.prevent="nextWeather"
    >
      <g clip-path="url(#window-glass)">
        <rect fill="url(#window-sky)" height="180" width="230" x="30" y="20" />

        <template v-if="time.isBreakTime">
          <circle v-for="star in STARS" :key="star.x" :cx="star.x" :cy="star.y" fill="#fff" r="1.3" />
          <path d="M205 45 a24 24 0 1 0 20 36 a19 19 0 1 1 -20 -36" fill="#fdf0c4" />
        </template>

        <circle v-else :cx="sun.x" :cy="sun.y" fill="#ffe9a8" r="17" />

        <!-- 陰天的灰色 -->
        <rect
          v-if="weather.id !== 'sunny'"
          fill="#5d6f7a"
          height="180"
          opacity="0.4"
          width="230"
          x="30"
          y="20"
        />

        <path d="M30 165 q50 -45 105 -12 t125 -20 v70 h-230z" fill="#6f8d80" />
        <path d="M30 182 q70 -30 130 -6 t100 -8 v40 h-230z" fill="#4c6a60" />

        <g v-if="weather.id === 'rain'" stroke="#e2eef2" stroke-width="1.5">
          <line
            v-for="drop in DROPS"
            :key="drop.id"
            class="rain"
            :style="{ animationDelay: `${drop.delay}s` }"
            :x1="drop.x"
            :x2="drop.x - 3"
            y1="10"
            y2="24"
          />
        </g>

        <g v-if="weather.id === 'snow'" fill="#fff">
          <circle
            v-for="drop in DROPS"
            :key="drop.id"
            class="snow"
            :cx="drop.x"
            cy="14"
            :r="1.5 + (drop.id % 3) * 0.6"
            :style="{ animationDelay: `${drop.delay * 6}s` }"
          />
        </g>
      </g>

      <g fill="none" stroke="#8a6642" stroke-width="8">
        <rect height="180" rx="4" width="230" x="30" y="20" />
        <path d="M145 20 v180 M30 105 h230" stroke-width="5" />
      </g>

      <rect fill="#75543a" height="10" rx="3" width="254" x="18" y="200" />
    </g>

    <!-- 書桌 -->
    <rect fill="#8a6642" height="14" rx="4" width="390" x="5" y="246" />

    <!-- 桌燈，點了切換深淺色 -->
    <g
      :aria-label="isDark ? '關燈，切換成淺色模式' : '開燈，切換成深色模式'"
      class="clickable"
      role="button"
      tabindex="0"
      @click="toggleLamp"
      @keydown.enter="toggleLamp"
      @keydown.space.prevent="toggleLamp"
    >
      <rect fill="transparent" height="140" width="90" x="290" y="106" />
      <path v-if="isDark" d="M311 158 L286 246 H384 L359 158z" fill="#ffe28a" opacity="0.35" />
      <path d="M335 158 v84" stroke="#4a3a2c" stroke-width="5" />
      <rect fill="#4a3a2c" height="7" rx="3" width="50" x="310" y="239" />
      <path d="M318 112 h34 l16 48 h-66z" :fill="isDark ? '#ffd977' : '#c8815a'" />
    </g>

    <!-- 咖啡，完成一個番茄鐘少一口 -->
    <g>
      <path d="M212 212 h42 v24 q0 10 -10 10 h-22 q-10 0 -10 -10z" fill="#fffaf0" stroke="#cbb898" />
      <path d="M254 218 q14 0 12 10 q-2 8 -14 7" fill="none" stroke="#fffaf0" stroke-width="4" />
      <rect fill="#6d4630" :height="coffee * 6" width="34" x="216" :y="242 - coffee * 6" />

      <path
        v-if="coffee === SIPS"
        class="steam"
        d="M225 206 q-4 -6 0 -11 M241 206 q-4 -6 0 -11"
        fill="none"
        stroke="#fff"
        stroke-width="2"
      />
    </g>
  </svg>

  <div class="d-flex flex-wrap justify-center">
    <v-btn :prepend-icon="weather.icon" variant="text" @click="nextWeather">
      {{ weather.name }}
    </v-btn>

    <v-btn
      :aria-pressed="soundOn"
      :prepend-icon="soundOn ? 'mdi-volume-high' : 'mdi-volume-off'"
      variant="text"
      @click="toggleSound"
    >
      環境音
    </v-btn>

    <v-btn prepend-icon="mdi-desk-lamp" variant="text" @click="toggleLamp">
      {{ isDark ? '關燈' : '開燈' }}
    </v-btn>
  </div>

  <p class="text-center">{{ coffeeText }}</p>
</template>

<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { useTheme } from 'vuetify'
import { useHistoryStore } from '@/stores/history'
import { useSettingsStore } from '@/stores/settings'
import { useTimeStore } from '@/stores/time'
import { createAmbience } from '@/utils/ambience'

const history = useHistoryStore()
const settings = useSettingsStore()
const time = useTimeStore()
const vuetifyTheme = useTheme()

// 一杯咖啡可以喝幾口
const SIPS = 4

const WEATHERS = [
  { id: 'sunny', name: '晴天', icon: 'mdi-weather-sunny' },
  { id: 'rain', name: '下雨', icon: 'mdi-weather-pouring' },
  { id: 'snow', name: '下雪', icon: 'mdi-weather-snowy' },
]

// 雨滴和雪花的位置
const DROPS = Array.from({ length: 36 }, (_, id) => ({
  id,
  x: 32 + ((id * 67) % 228),
  delay: -((id * 0.37) % 1),
}))
const STARS = Array.from({ length: 22 }, (_, id) => ({
  x: 36 + ((id * 83) % 220),
  y: 26 + ((id * 37) % 95),
}))

// 不同進度的天空顏色，[上, 下]
const SKY = [
  { at: 0, colors: ['#f3bfa2', '#fdeccb'] },
  { at: 0.3, colors: ['#8fc3dc', '#dff0f2'] },
  { at: 0.7, colors: ['#8fbdd6', '#f3e3b8'] },
  { at: 1, colors: ['#5d5a86', '#f0986a'] },
]
const NIGHT = ['#101d35', '#2f4563']

// 兩個顏色依比例混合
const mix = (from, to, ratio) =>
  `rgb(${[1, 3, 5]
    .map((i) => {
      const a = Number.parseInt(from.slice(i, i + 2), 16)
      const b = Number.parseInt(to.slice(i, i + 2), 16)
      return Math.round(a + (b - a) * ratio)
    })
    .join(' ')})`

const sky = computed(() => {
  if (time.isBreakTime) return NIGHT
  const next = Math.max(
    1,
    SKY.findIndex((step) => step.at >= time.progress),
  )
  const from = SKY[next - 1]
  const to = SKY[next]
  const ratio = (time.progress - from.at) / (to.at - from.at)
  return from.colors.map((color, i) => mix(color, to.colors[i], ratio))
})

// 太陽從左邊升起，右邊落下
const sun = computed(() => ({
  x: 50 + time.progress * 190,
  y: 145 - Math.sin(time.progress * Math.PI) * 95,
}))

const isDark = computed(() => vuetifyTheme.current.value.dark)
const toggleLamp = () => {
  settings.appearance = isDark.value ? 'light' : 'dark'
}

const ambience = createAmbience()
const soundOn = ref(false)
const weatherIndex = ref(0)
const weather = computed(() => WEATHERS[weatherIndex.value])

const nextWeather = () => {
  weatherIndex.value = (weatherIndex.value + 1) % WEATHERS.length
  if (soundOn.value) ambience.play(weather.value.id)
}

const toggleSound = () => {
  soundOn.value = !soundOn.value
  if (soundOn.value) {
    ambience.play(weather.value.id)
  } else {
    ambience.stop()
  }
}

// 換主題時停止環境音
onUnmounted(() => ambience.stop())

// 剩下幾口咖啡，喝完會換一杯新的
const coffee = computed(() => SIPS - (history.completedRecords.length % SIPS))
const coffeeText = computed(() => {
  const cups = Math.floor(history.completedRecords.length / SIPS)
  return `這杯咖啡還有 ${coffee.value} 口，已經喝完 ${cups} 杯`
})
</script>

<style scoped>
.window {
  display: block;
  width: 100%;
}

.clickable {
  cursor: pointer;
}

.clickable:focus-visible {
  outline: 3px solid rgb(var(--v-theme-primary));
}

.rain {
  animation: fall 0.8s linear infinite;
}

.snow {
  animation: fall 6s linear infinite;
}

.steam {
  animation: steam 3s ease-in-out infinite;
}

@keyframes fall {
  from {
    transform: translate(6px, -10px);
  }

  to {
    transform: translate(-14px, 200px);
  }
}

@keyframes steam {
  50% {
    opacity: 0.3;
    transform: translateY(-3px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rain,
  .snow,
  .steam {
    animation-play-state: paused;
  }
}
</style>
