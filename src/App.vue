<template>
  <v-app>
    <v-app-bar color="primary">
      <v-container class="bar d-flex align-center">
        <v-app-bar-title>番茄鐘</v-app-bar-title>

        <v-btn
          v-for="link in links"
          :key="link.to"
          class="tab"
          :prepend-icon="link.icon"
          :to="link.to"
        >
          {{ link.text }}
        </v-btn>
      </v-container>
    </v-app-bar>

    <v-main>
      <div class="notebook">
        <!-- Component 代表目前應該顯示的頁面元件 -->
        <router-view v-slot="{ Component }">
          <!--
            keep-alive 被包住的內容不會被銷毀
            include 指定要保留的元件名稱
          -->
          <!-- component 動態元件，用 is 定義顯示什麼元件 -->
          <keep-alive include="index">
            <component :is="Component" />
          </keep-alive>
        </router-view>
      </div>
    </v-main>

    <v-footer app class="footer justify-center" color="background">
      <a
        href="https://www.flaticon.com/free-icons/pomodoro-technique"
        title="pomodoro technique icons"
      >
        Pomodoro technique icons created by Magnific - Flaticon
      </a>
    </v-footer>
  </v-app>
</template>

<script setup>
const links = [
  { icon: 'mdi-home', to: '/', text: '首頁' },
  { icon: 'mdi-format-list-checkbox', to: '/list', text: '事項' },
  { icon: 'mdi-cog', to: '/settings', text: '設定' },
]
</script>

<style>
/* 圓潤可愛的粉圓體 */
.v-application {
  --v-font-body: 'Huninn', 'Roboto', sans-serif;
  --v-font-heading: var(--v-font-body);

  font-family: var(--v-font-body);
}
</style>

<style scoped>
.bar {
  max-width: 1200px;
  height: 64px;
  padding-block: 0;
}

/* 導覽按鈕做成索引標籤，目前頁面的標籤和紙張同色 */
.tab {
  align-self: flex-end;
  height: 48px;
  border-radius: 10px 10px 0 0;
}

.tab.v-btn--active {
  color: rgb(var(--v-theme-on-surface));
  background: rgb(var(--v-theme-surface));
}

.tab.v-btn--active :deep(.v-btn__overlay) {
  opacity: 0;
}

.notebook {
  --line: 32px;
  --ring: 48px;

  position: relative;
  max-width: 1200px;
  min-height: calc(100% - 48px);
  padding: 16px 16px 32px calc(var(--ring) + 24px);
  margin: 24px auto;
  color: rgb(var(--v-theme-on-surface));
  background:
    linear-gradient(rgb(var(--v-theme-margin)), rgb(var(--v-theme-margin))) calc(var(--ring) + 8px)
      0 / 2px 100% no-repeat,
    repeating-linear-gradient(
      transparent 0 calc(var(--line) - 1px),
      rgb(var(--v-theme-rule)) calc(var(--line) - 1px) var(--line)
    ),
    rgb(var(--v-theme-surface));
  border-radius: 6px 12px 12px 6px;
  /* 後面疊幾張紙的厚度 */
  box-shadow:
    3px 3px 0 -1px rgb(var(--v-theme-surface)),
    4px 4px 0 -1px rgb(0 0 0 / 25%),
    7px 7px 0 -2px rgb(var(--v-theme-surface)),
    8px 8px 0 -2px rgb(0 0 0 / 25%),
    0 12px 28px rgb(0 0 0 / 35%);
}

/* 左側的打孔 */
.notebook::before,
.notebook::after {
  position: absolute;
  top: 16px;
  bottom: 16px;
  pointer-events: none;
  content: '';
}

.notebook::before {
  left: 16px;
  width: 16px;
  background: radial-gradient(circle, rgb(var(--v-theme-background)) 6px, transparent 7px) 0 0 /
    16px 40px repeat-y;
}

/* 穿過打孔的線圈 */
.notebook::after {
  left: -10px;
  width: 36px;
  background: linear-gradient(
      transparent 16px,
      #777 16px,
      #e8e8e8 19px,
      #888 23px,
      transparent 23px
    )
    0 0 / 100% 40px repeat-y;
}

.notebook :deep(.v-container) {
  max-width: 100%;
}

.notebook :deep(.v-table) {
  background: transparent;
}

.notebook :deep(:is(h1, h2)) {
  text-decoration: underline wavy rgb(var(--v-theme-margin)) 2px;
  text-underline-offset: 8px;
}

.footer a {
  color: inherit;
}

@media (max-width: 1240px) {
  .notebook {
    margin-inline: 16px;
  }
}

@media (max-width: 599px) {
  .notebook {
    --ring: 28px;

    padding: 8px 0 24px calc(var(--ring) + 10px);
    margin: 12px 12px 12px 14px;
  }

  .notebook::before {
    left: 10px;
  }

  .notebook::after {
    width: 30px;
  }
}
</style>
