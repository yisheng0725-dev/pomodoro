<template>
  <plant-figure :id="plantId" class="plant" :class="{ 'plant--sway': counting }" :growth="growth" />
  <p class="text-center">{{ stateText }}</p>

  <h3 class="mt-6 mb-2 text-center">標本冊（{{ history.completedRecords.length }} 株）</h3>
  <p v-if="specimens.length === 0" class="text-center">完成一個番茄鐘，就會壓成一份標本</p>

  <div v-else class="book">
    <button
      v-for="record in specimens"
      :key="record.id"
      class="specimen"
      type="button"
      @click="selected = record"
    >
      <plant-figure v-if="record.completed" :id="record.id" class="specimen__plant" />
      <v-icon v-else class="specimen__leaf" color="#a9743f" icon="mdi-leaf" size="40" />
      <span class="specimen__name">{{ getName(record) }}</span>
    </button>
  </div>

  <v-dialog v-model="dialog" max-width="360">
    <v-card v-if="selected" class="text-center" :title="getName(selected)">
      <v-card-text>
        <plant-figure v-if="selected.completed" :id="selected.id" class="plant" />
        <v-icon v-else color="#a9743f" icon="mdi-leaf" size="80" />
        <p class="mt-4">{{ selected.text }}</p>
        <p>{{ selected.completed ? '採集於' : '落下於' }} {{ formatDate(selected.finishedAt) }}</p>
      </v-card-text>

      <v-card-actions>
        <v-btn block @click="selected = null">闔上</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed, ref } from 'vue'
import PlantFigure from '@/components/PlantFigure.vue'
import { PLANTS } from '@/constants/plants'
import { useHistoryStore } from '@/stores/history'
import { useTimeStore } from '@/stores/time'
import { formatDate } from '@/utils/date'

defineProps({
  counting: Boolean,
})

const history = useHistoryStore()
const time = useTimeStore()

// 休息時顯示剛完成的植物，其他時候顯示正在種的
const showLast = computed(() => time.isBreakTime && history.lastRecord)

// 下一筆紀錄的 id 就是 history.id，所以長大的植物和標本會是同一種
const plantId = computed(() => (showLast.value ? history.lastRecord.id : history.id))

const growth = computed(() => {
  if (!showLast.value) return time.progress
  return history.lastRecord.completed ? 1 : 0.2
})

const stateText = computed(() => {
  const name = PLANTS[plantId.value % PLANTS.length].name
  if (showLast.value) {
    return history.lastRecord.completed ? `${name}開花了，休息一下` : '這株沒有長大，留下一片落葉'
  }
  if (time.progress === 0) return '種子埋好了，開始專注就會發芽'
  return `${name}長到 ${Math.floor(time.progress * 100)}%`
})

// 新的排前面
const specimens = computed(() => history.records.toReversed())

const getName = (record) =>
  record.completed ? PLANTS[record.id % PLANTS.length].name : '落葉'

const selected = ref(null)
const dialog = computed({
  get: () => selected.value !== null,
  set: (open) => {
    if (!open) selected.value = null
  },
})
</script>

<style scoped>
.plant {
  display: block;
  height: 240px;
  margin: 0 auto;
  transform-origin: bottom;
}

.plant--sway {
  animation: sway 6s ease-in-out infinite;
}

@keyframes sway {
  0%,
  100% {
    transform: rotate(-1.5deg);
  }

  50% {
    transform: rotate(1.5deg);
  }
}

.book {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
  gap: 12px;
  max-height: 320px;
  padding: 4px;
  overflow-y: auto;
}

.specimen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  height: 136px;
  padding: 8px 4px;
  font: inherit;
  cursor: pointer;
  color: #4a3f2c;
  background: #fbf6e6;
  border: 1px solid #d9cba9;
}

/* 壓乾的植物顏色比較舊 */
.specimen__plant {
  height: 92px;
  filter: sepia(0.5);
}

.specimen__leaf {
  margin: auto;
}

.specimen__name {
  font-size: 0.8rem;
}

@media (prefers-reduced-motion: reduce) {
  .plant--sway {
    animation: none;
  }
}
</style>
