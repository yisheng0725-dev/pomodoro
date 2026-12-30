<template>
  <v-slider
    :disabled="!editable"
    hide-details
    label="專注時間"
    :max="60"
    :min="5"
    :model-value="minutes"
    :step="1"
    @update:model-value="time.setFocusMinutes($event)"
  >
    <template #append>{{ minutes }} 分鐘</template>
  </v-slider>
</template>

<script setup>
import { computed } from 'vue'
import { useListStore } from '@/stores/list'
import { useTimeStore } from '@/stores/time'

const list = useListStore()
const time = useTimeStore()

const minutes = computed(() => Math.round(time.focusTime / 60))

// 還沒開始專注才能調整，避免倒數到一半時間被重設
const editable = computed(() => list.currentItem.length === 0 && !time.isBreakTime)
</script>
