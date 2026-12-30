<template>
  <!-- 首頁快速切換主題的選單 -->
  <v-menu>
    <template #activator="{ props: menuProps }">
      <v-btn
        v-bind="menuProps"
        append-icon="mdi-menu-down"
        :prepend-icon="settings.theme.icon"
        variant="text"
      >
        {{ settings.theme.name }}
      </v-btn>
    </template>

    <v-list>
      <v-list-item
        v-for="theme in THEMES"
        :key="theme.id"
        :active="theme.id === settings.theme.id"
        :prepend-icon="theme.icon"
        :title="theme.name"
        @click="settings.themeId = theme.id"
      />
    </v-list>
  </v-menu>
</template>

<script setup>
import { THEMES } from '@/constants/themes'
import { useSettingsStore } from '@/stores/settings'

const settings = useSettingsStore()
</script>
