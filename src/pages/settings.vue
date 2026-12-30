<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-center">設定</h1>
      </v-col>

      <v-col cols="12">
        <h2 class="mb-4">主題</h2>

        <div class="themes">
          <button
            v-for="theme in THEMES"
            :key="theme.id"
            :aria-pressed="theme.id === settings.theme.id"
            class="theme"
            :class="{ 'theme--selected': theme.id === settings.theme.id }"
            :style="{
              color: theme.light['on-surface'],
              background: theme.light.surface,
              borderTopColor: theme.light.primary,
            }"
            type="button"
            @click="settings.themeId = theme.id"
          >
            <strong><v-icon :icon="theme.icon" /> {{ theme.name }}</strong>
            <span>{{ theme.description }}</span>

            <span class="theme__colors">
              <i v-for="color in theme.notes" :key="color" :style="{ background: color }"></i>
            </span>
          </button>
        </div>
      </v-col>

      <v-col cols="12" md="6">
        <h2 class="mb-4">深淺色</h2>

        <v-btn-toggle v-model="settings.appearance" color="primary" divided mandatory variant="text">
          <v-btn value="system">跟隨系統</v-btn>
          <v-btn value="light">淺色</v-btn>
          <v-btn value="dark">深色</v-btn>
        </v-btn-toggle>
      </v-col>

      <v-col cols="12" md="6">
        <h2 class="mb-4">倒數</h2>
        <focus-slider />
      </v-col>

      <v-col cols="12">
        <h2>鈴聲</h2>

        <v-radio-group v-model="settings.selectedAlarmId">
          <v-table>
            <thead>
              <tr>
                <th>名稱</th>
                <th>試聽</th>
                <th>選擇</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="alarm in ALARMS" :key="alarm.id">
                <td>{{ alarm.name }}</td>

                <td>
                  <audio controls :src="alarm.file"></audio>
                </td>

                <td>
                  <v-radio :value="alarm.id"></v-radio>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-radio-group>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import FocusSlider from '@/components/FocusSlider.vue'
import { ALARMS } from '@/constants/alarms'
import { THEMES } from '@/constants/themes'
import { useSettingsStore } from '@/stores/settings'

const settings = useSettingsStore()
</script>

<style scoped>
.themes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.theme {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  font: inherit;
  text-align: left;
  cursor: pointer;
  border: 0;
  border-top: 10px solid;
  border-radius: 4px;
  box-shadow: 0 3px 8px rgb(0 0 0 / 25%);
}

.theme--selected {
  outline: 3px solid rgb(var(--v-theme-primary));
  outline-offset: 3px;
}

.v-btn-toggle {
  border: 2px solid rgb(var(--v-theme-on-surface));
  border-radius: 20px 8px 18px 8px / 8px 18px 8px 20px;
}

.theme__colors {
  display: flex;
  gap: 4px;
  margin-top: auto;
}

.theme__colors i {
  width: 20px;
  height: 20px;
  border: 1px solid rgb(0 0 0 / 15%);
  border-radius: 50%;
}
</style>

<route lang="yaml">
meta:
  title: 設定
</route>
