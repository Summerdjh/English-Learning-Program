<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: String,
  size: { type: Number, default: 20 },
  color: { type: String, default: '#56645e' },
  filled: Boolean
})

const paths = {
  home: 'M3 11Q3 9 5 8L10 3.8Q12 2 14 3.8L19 8Q21 9 21 11V18Q21 21 18 21H15V15Q15 14 14 14H10Q9 14 9 15V21H6Q3 21 3 18Z',
  road: 'M3 5L9 2.8L15 5L21 2.8V19L15 21.2L9 19L3 21.2ZM9 2.8V19M15 5V21',
  library: 'M3 4Q8 2 12 5Q16 2 21 4V20Q16 18 12 21Q8 18 3 20ZM12 5V21',
  profile: 'M16.5 7.5A4.5 4.5 0 1 1 7.5 7.5A4.5 4.5 0 1 1 16.5 7.5M4 21Q4 15 12 15T20 21Z',
  right: 'M9 5L16 12L9 19',
  left: 'M15 5L8 12L15 19',
  down: 'M5 9L12 16L19 9',
  up: 'M5 15L12 8L19 15',
  arrow: 'M3 12H20M13 5L20 12L13 19',
  play: 'M6.5 4.5Q6.5 2 9 3.5L20.5 10.5Q22.5 12 20.5 13.5L9 20.5Q6.5 22 6.5 19.5Z',
  stop: 'M5 5H19V19H5Z',
  clock: 'M21.5 12A9.5 9.5 0 1 1 2.5 12A9.5 9.5 0 1 1 21.5 12M12 6V12L16 14',
  calendar: 'M7 2V6M17 2V6M3 9.5H21M6 4H18Q21 4 21 7V18Q21 21 18 21H6Q3 21 3 18V7Q3 4 6 4ZM8 14H9M14 14H15M8 17.5H9',
  sound: 'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
  heart: 'M12 21C-7 10 6-2 12 6.7C18-2 31 10 12 21Z',
  check: 'M5 12L10 17L20 6',
  star: 'M12 2L15.2 8.5L22 9.5L17 14.4L18.2 21.5L12 18L5.8 21.5L7 14.4L2 9.5L8.8 8.5Z',
  close: 'M6 6L18 18M6 18L18 6',
  flag: 'M5 21V4Q9 1.5 13 4T21 4V15Q17 17 13 15T5 15',
  search: 'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',
  copy: 'M8 11Q8 8 11 8H18Q21 8 21 11V18Q21 21 18 21H11Q8 21 8 18ZM16 5Q16 3 14 3H6Q3 3 3 6V14Q3 16 5 16',
  swap: 'M3 9Q5 3 12 3Q18 3 21 9M21 3V9H15M21 15Q19 21 12 21Q6 21 3 15M3 21V15H9',
  bulb: 'M9 18Q9 16 7 14C2 9 6 3 12 3C18 3 22 9 17 14Q15 16 15 18ZM10 21H14',
  bookmark: 'M5 21V5Q5 3 7 3H17Q19 3 19 5V21L12 16Z',
  mic: 'M8 6A4 4 0 1 1 16 6V11A4 4 0 0 1 8 11ZM5 10V11A7 7 0 0 0 19 11V10M12 18V22M9 22H15'
}
const glyphs = {
  fire: '<path fill="#ff943b" d="M11 1C18 6 22 10 21 15C20 20 17 23 12 23C5 23 1 18 3 12Q4 9 7 7Q6 10 9 11Q13 7 11 1"/><path fill="#ffe467" d="M12 22C5 21 10 15 13 12Q13 15 15 16C18 20 15 22 12 22"/>',
  sprout: '<path d="M11 20Q13 14 10 11" stroke="#278950" stroke-width="2.6" stroke-linecap="round" fill="none"/><path fill="#49bb72" d="M12 15Q1 15 1 5Q13 4 12 15"/><path fill="#87d15a" d="M12 12Q11 1 23 1Q24 13 12 12"/>',
  sparkle: '<path d="M9 6Q10 13 17 14Q10 15 9 22Q8 15 1 14Q8 13 9 6M18 1Q19 5 23 6Q19 7 18 11Q17 7 13 6Q17 5 18 1Z" fill="#ffbf29" stroke="#ffad29" stroke-width=".6"/>',
  quotes: '<path fill="#60b88a" d="M1 17V13Q1 6 9 4L10 7Q5 8 5 12H9V20H1ZM13 17V13Q13 6 21 4L22 7Q17 8 17 12H21V20H13Z"/>'
}
const iconStyle = computed(() => {
  const path = glyphs[props.name] || '<path d="' + paths[props.name] + '" stroke="' + props.color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="' + (props.filled ? props.color : 'none') + '"/>'
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">' + path + '</svg>'
  return { width: props.size + 'px', height: props.size + 'px', backgroundImage: 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")' }
})
</script>

<template>
  <view class="glyph" :style="iconStyle" aria-hidden="true" />
</template>

<style>
.glyph { display: block; flex-shrink: 0; background-repeat: no-repeat; background-position: center; background-size: contain; }
</style>
