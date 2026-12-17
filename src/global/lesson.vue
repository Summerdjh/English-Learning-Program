<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import Lesson from '../components/Lesson.vue'
import { lessonsById, trackById } from '../logic/course.js'

const lesson = ref(null)
onLoad(({ id }) => {
  const selected = lessonsById[id]
  lesson.value = selected?.track === 'global' ? selected : trackById.global.lessons[0]
})
</script>
<template>
  <Lesson v-if="lesson" :lesson="lesson" />
</template>
