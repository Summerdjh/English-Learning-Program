<script setup>
import { computed } from 'vue'
import { clock, go, study } from '../logic/state.js'
import { dateKey, dayOffset } from '../logic/course.js'
import UiIcon from './Icon.vue'

const days = computed(() => {
  const first = (dayOffset(clock.today, 0).getDay() + 6) % 7
  return [...'一二三四五六日'].map((name, n) => {
    const date = dayOffset(clock.today, n - first)
    return { name, date: date.getDate(), today: n === first, done: study.days.includes(dateKey(date)) }
  })
})
const daysDone = computed(() => days.value.filter(day => day.done).length)
</script>

<template>
  <view class="panel weekly">
    <view class="between">
      <view class="inline box-title">
        <UiIcon name="calendar" color="#ed9d3f" :size="22" />本周打卡
      </view>
      <button class="text-link inline" @click="go('profile')">
        已打卡 {{ daysDone }} 天 <UiIcon name="right" :size="14" color="#8b9a91" />
      </button>
    </view>
    <view class="between week-list">
      <view v-for="day in days" :key="day.name" class="day">
        <text>周{{ day.name }}</text>
        <view class="day-dot" :class="{ today: day.today, done: day.done }">
          <UiIcon v-if="day.done" name="check" color="#fff" :size="18" />
          <text v-else>{{ day.today ? '今' : day.date }}</text>
        </view>
      </view>
    </view>
  </view>
</template>
<style>
.week-list { margin-top: 16px; }
.day { text-align: center; font-size: 13px; color: #728078; }
.day-dot { width: 37px; height: 37px; border-radius: 50%; background: #f3f6f1; margin: 9px auto 0; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 600; color: #607168; }
.day-dot.today { color: #1d985e; background: #e7f8ed; border: 1.5px dashed #37b577; }
.day-dot.done { background: #37b577; color: #fff; }
@media screen and (max-width: 920px) { .day-dot { width: 31px; height: 31px; } .week-list { gap: 3px; } }
</style>
