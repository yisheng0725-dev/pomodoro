<template>
  <!-- 便利貼底色固定是淺色，所以固定用 light 主題，避免深色模式時文字看不清楚 -->
  <v-sheet class="note" :class="{ 'note--done': done }" :style="noteStyle" tag="li" theme="light">
    <div class="note__content">
      <slot></slot>
    </div>

    <div class="note__actions">
      <slot name="actions"></slot>
    </div>
  </v-sheet>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // 用 id 決定顏色和角度，同一張便利貼每次顯示都一樣
  id: { type: Number, required: true },
  done: Boolean,
})

const COLORS = ['#b8a85d', '#a9c3c4', '#fffaeb', '#dccf94', '#d9b98c']
const ANGLES = [-2, 1.5, -1, 2]

const noteStyle = computed(() => ({
  '--note-color': COLORS[props.id % COLORS.length],
  '--note-angle': `${ANGLES[props.id % ANGLES.length]}deg`,
}))
</script>

<style scoped>
.note {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 200px;
  padding: 32px 16px 8px;
  color: #1c393f;
  background: linear-gradient(rgb(0 0 0 / 6%), transparent 25%) var(--note-color);
  border-radius: 2px 2px 24px 2px;
  box-shadow: 0 6px 12px rgb(0 0 0 / 25%);
  transform: rotate(var(--note-angle));
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

/* 上方的膠帶 */
.note::before {
  position: absolute;
  top: -10px;
  left: 50%;
  width: 80px;
  height: 24px;
  content: '';
  background: rgb(255 255 255 / 55%);
  box-shadow: 0 1px 3px rgb(0 0 0 / 20%);
  transform: translateX(-50%) rotate(-2deg);
}

/* 滑過或編輯時轉正 */
.note:hover,
.note:focus-within {
  z-index: 1;
  box-shadow: 0 10px 20px rgb(0 0 0 / 30%);
  transform: rotate(0deg) translateY(-4px);
}

.note__content {
  flex: 1;
  font-size: 1.25rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.note__actions {
  display: flex;
  justify-content: flex-end;
}

.note--done {
  filter: saturate(0.5);
}

.note--done .note__content {
  text-decoration: line-through;
}

@media (prefers-reduced-motion: reduce) {
  .note {
    transition: none;
  }
}
</style>
