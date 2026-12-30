<template>
  <ul class="notes">
    <slot></slot>
  </ul>
</template>

<style scoped>
.notes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 32px 24px;
  padding: 16px 8px;
  list-style: none;
}
</style>
