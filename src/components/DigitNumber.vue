<template>
  <svg data-name="圖層_1" version="1.1" viewBox="0 0 414 704">
    <!-- Generator: Adobe Illustrator 31.0.0, SVG Export Plug-In . SVG Version: 2.1.5 Build 84)  -->

    <rect
      :class="{ active: '02356789'.includes(data) }"
      height="46"
      rx="23"
      ry="23"
      width="368"
      x="23"
      y="0"
    />

    <rect
      :class="{ active: '045689'.includes(data) }"
      height="46"
      rx="23"
      ry="23"
      transform="translate(210.5 164.5) rotate(90)"
      width="264"
      x="-109"
      y="164.5"
    />

    <rect
      :class="{ active: '01234789'.includes(data) }"
      height="46"
      rx="23"
      ry="23"
      transform="translate(578.5 -203.5) rotate(90)"
      width="264"
      x="259"
      y="164.5"
    />

    <rect
      :class="{ active: '2345689'.includes(data) }"
      height="46"
      rx="23"
      ry="23"
      width="368"
      x="23"
      y="329"
    />

    <rect
      :class="{ active: '0268'.includes(data) }"
      height="46"
      rx="23"
      ry="23"
      transform="translate(539.5 493.5) rotate(90)"
      width="264"
      x="-109"
      y="493.5"
    />

    <rect
      :class="{ active: '013456789'.includes(data) }"
      height="46"
      rx="23"
      ry="23"
      transform="translate(907.5 125.5) rotate(90)"
      width="264"
      x="259"
      y="493.5"
    />

    <rect
      :class="{ active: '0235689'.includes(data) }"
      height="46"
      rx="23"
      ry="23"
      width="368"
      x="23"
      y="658"
    />

    <circle :class="{ active: ':'.includes(data) }" cx="207.04" cy="187.46" r="19" />
    <circle :class="{ active: ':'.includes(data) }" cx="207" cy="511.63" r="19" />
  </svg>
</template>

<script setup>
defineProps({
  color: String,
  borderColor: { type: String, default: 'transparent' },
  data: String,
})
</script>

<style scoped>
svg {
  width: 100px;
  height: 150px;
  overflow: visible;
  filter: drop-shadow(0px 0px 5px black);
}

rect,
circle {
  fill: transparent;
}

.active {
  fill: v-bind(color);
  stroke: v-bind(borderColor);
  stroke-width: 8;
}
</style>
