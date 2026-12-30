<template>
  <svg aria-hidden="true" class="postmark" viewBox="0 0 160 90">
    <g fill="none" stroke="currentColor" stroke-width="2.5">
      <circle cx="45" cy="45" r="40" />
      <circle cx="45" cy="45" r="30" stroke-width="1.5" />

      <path
        v-for="y in [25, 38, 51, 64]"
        :key="y"
        :d="`M88 ${y} q9 -7 18 0 t18 0 t18 0 t18 0`"
      />
    </g>

    <g fill="currentColor" text-anchor="middle">
      <text font-size="10" x="45" y="35">番茄郵局</text>
      <text font-size="10.5" font-weight="bold" x="45" y="50">{{ formatDate(date) }}</text>
      <text font-size="10" x="45" y="64">完成</text>
    </g>
  </svg>
</template>

<script setup>
import { formatDate } from '@/utils/date'

defineProps({
  date: { type: Number, required: true },
})
</script>

<style scoped>
.postmark {
  opacity: 0.8;
  transform: rotate(-12deg);
}
</style>
