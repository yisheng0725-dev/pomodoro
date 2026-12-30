<template>
  <svg aria-hidden="true" viewBox="0 0 200 240">
    <path
      class="stem"
      d="M100 232 C92 180 112 140 100 52"
      fill="none"
      pathLength="1"
      :stroke="kind.stem"
      stroke-dasharray="1"
      :stroke-dashoffset="1 - Math.min(1, growth / 0.85)"
      stroke-linecap="round"
      stroke-width="4"
    />

    <g v-for="leaf in LEAVES" :key="leaf.y" :transform="`translate(${leaf.x} ${leaf.y})`">
      <g
        class="part"
        :style="{ transform: `rotate(${leaf.angle}deg) scale(${sizeAt(leaf.at)})` }"
      >
        <path :d="kind.leaf" :fill="kind.color" />
        <path d="M0 0 H38" fill="none" :stroke="kind.stem" />
      </g>
    </g>

    <g transform="translate(100 50)">
      <g class="part" :style="{ transform: `scale(${sizeAt(0.85)})` }">
        <ellipse
          v-for="petal in kind.petals"
          :key="petal"
          cx="0"
          cy="-16"
          :fill="kind.flower"
          rx="8"
          ry="15"
          :transform="`rotate(${(360 / kind.petals) * petal})`"
        />

        <circle fill="#e3b94f" r="7" />
      </g>
    </g>
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { PLANTS } from '@/constants/plants'

const props = defineProps({
  // 植物種類，用紀錄的 id 決定
  id: { type: Number, required: true },
  // 生長進度 0 ~ 1
  growth: { type: Number, default: 1 },
})

// at 是長到多少時開始長葉子
const LEAVES = [
  { x: 97, y: 200, angle: -25, at: 0.12 },
  { x: 98, y: 180, angle: 205, at: 0.24 },
  { x: 102, y: 152, angle: -30, at: 0.38 },
  { x: 103, y: 128, angle: 210, at: 0.5 },
  { x: 104, y: 104, angle: -38, at: 0.62 },
  { x: 102, y: 82, angle: 218, at: 0.73 },
]

const kind = computed(() => PLANTS[props.id % PLANTS.length])

// 從 at 開始，再過 0.15 就長到最大
const sizeAt = (at) => Math.min(1, Math.max(0, (props.growth - at) / 0.15))
</script>

<style scoped>
.stem {
  transition: stroke-dashoffset 1s linear;
}

.part {
  transition: transform 1s linear;
}

@media (prefers-reduced-motion: reduce) {
  .stem,
  .part {
    transition: none;
  }
}
</style>
