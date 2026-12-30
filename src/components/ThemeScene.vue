<template>
  <section class="scene">
    <div class="text-center mb-2">
      <theme-picker />
    </div>

    <component :is="SCENES[settings.theme.id]" :counting="counting" />
  </section>
</template>

<script setup>
import BookScene from '@/components/scenes/BookScene.vue'
import PlantScene from '@/components/scenes/PlantScene.vue'
import StampScene from '@/components/scenes/StampScene.vue'
import VinylScene from '@/components/scenes/VinylScene.vue'
import WindowScene from '@/components/scenes/WindowScene.vue'
import ThemePicker from '@/components/ThemePicker.vue'
import { useSettingsStore } from '@/stores/settings'

defineProps({
  // 是不是正在倒數
  counting: Boolean,
})

const settings = useSettingsStore()

// 主題 id 對應的互動場景
const SCENES = {
  window: WindowScene,
  stamp: StampScene,
  plant: PlantScene,
  book: BookScene,
  vinyl: VinylScene,
}
</script>

<style scoped>
.scene {
  max-width: 480px;
  margin: 0 auto;
}
</style>
