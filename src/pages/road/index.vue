<script setup>
import { asset } from '../../logic/asset.js'
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import Shell from '../../components/Shell.vue'
import UiIcon from '../../components/Icon.vue'
import { tracks, trackById, completed, firstUnfinished } from '../../logic/course.js'
import { study, openLesson } from '../../logic/state.js'

const selected = ref(study.current)
const phaseIndex = ref(0)
const openWeek = ref(1)
const track = computed(() => trackById[selected.value])
const total = computed(() => track.value.lessons.length)
const count = computed(() => completed(track.value.lessons, study.done))
const next = computed(() => {
  const last = study.visited.find(id => id.startsWith(selected.value + '-'))
  return firstUnfinished(track.value, study.done, last)
})
const span = computed(() => track.value.weeks.length / 4)
const milestones = computed(() => track.value.phases.map((title, i) => {
  const start = i * span.value
  const end = start + span.value
  const weeks = track.value.weeks.slice(start, end)
  return {
    title, start: start + 1, end,
    done: weeks.every(w => w.lessons.every(l => study.done.includes(l.id))),
    weeks: weeks.map((week, n) => ({ ...week, number: start + n + 1, count: completed(week.lessons, study.done) }))
  }
}))
const visible = computed(() => milestones.value[phaseIndex.value].weeks)

function selectTrack(id) {
  selected.value = id
  openWeek.value = next.value.week
  phaseIndex.value = Math.floor((next.value.week - 1) / span.value)
}
function selectPhase(index) {
  phaseIndex.value = index
  openWeek.value = visible.value.find(w => w.number === next.value.week)?.number || visible.value[0].number
}
onLoad(query => selectTrack(trackById[query.track]?.weeks ? query.track : study.current))
</script>

<template>
  <Shell tab="road">
    <view class="road-content">
      <view class="road-heading">
        <view class="title">学习路线</view>
        <view class="tabs">
          <button v-for="item in tracks" :key="item.id" class="filter" :class="{ selected: selected === item.id }" @click="selectTrack(item.id)">{{ item.name }}</button>
        </view>
      </view>

      <view class="track-summary">
        <image class="track-image" mode="aspectFit" :src="asset(track.id + '.png')" />
        <view class="summary-detail">
          <view class="item-title">{{ track.weeks.length }} 周计划 · 每周 3 课</view>
          <view class="track-desc">{{ track.intro }}</view>
          <view class="inline bar-count">
            <view class="rail"><view class="rail-fill" :style="{width: count / total * 100 + '%'}" /></view>
            <text>已完成 {{ count }}/{{ total }} 课</text>
          </view>
        </view>
        <button class="primary track-start" @click="openLesson(next)">
          {{ count === total ? '开始复习' : (count || study.visited.includes(next.id)) ? '继续学习' : '开始学习' }}
          <UiIcon name="arrow" color="#fff" :size="17" />
        </button>
      </view>

      <view class="phase-row">
        <button v-for="(phase, index) in milestones" :key="phase.start" class="phase" :class="{ chosen: phaseIndex === index }" @click="selectPhase(index)">
          <view class="phase-week">第 {{ phase.start }}–{{ phase.end }} 周</view>
          <view class="phase-name">{{ phase.title }}</view>
          <view v-if="phase.done" class="phase-check"><UiIcon name="check" :size="14" color="#fff" /></view>
        </button>
      </view>
      <view class="timeline">
        <view v-for="week in visible" :key="week.number" class="week-stop">
          <view class="stop" :class="{ here: week.number === openWeek, finished: week.count === 3 }">
            <UiIcon v-if="week.count === 3" name="check" :size="18" color="#fff" />
            <text v-else>{{ week.number }}</text>
          </view>
          <view class="panel week-panel">
            <button class="week-button between" @click="openWeek = openWeek === week.number ? 0 : week.number">
              <view class="inline week-label"><text class="week-num">第 {{ week.number }} 周</text><text class="item-title">{{ week.title }}</text></view>
              <view class="inline week-label">
                <text class="muted small">{{ week.count }}/3</text>
                <UiIcon :name="openWeek === week.number ? 'up' : 'down'" :size="16" />
              </view>
            </button>
            <view v-if="openWeek === week.number" class="week-detail">
              <view class="week-goal">{{ week.goal }}</view>
              <button v-for="lesson in week.lessons" :key="lesson.id" class="lesson-row between" @click="openLesson(lesson)">
                <view class="inline week-label"><text class="chip">{{ lesson.tag }}</text><text>{{ lesson.title }}</text></view>
                <view class="inline week-label">
                  <UiIcon v-if="study.done.includes(lesson.id)" name="check" color="#18a665" :size="20" />
                  <UiIcon v-else name="play" filled color="#2bac70" :size="16" />
                </view>
              </button>
            </view>
          </view>
        </view>
      </view>
      <view class="phase-nav between">
        <button v-if="phaseIndex" class="secondary" @click="selectPhase(phaseIndex - 1)">上一阶段</button><view v-else />
        <button v-if="phaseIndex < 3" class="secondary" @click="selectPhase(phaseIndex + 1)">下一阶段 <UiIcon name="arrow" color="#20885a" :size="17" /></button>
      </view>
    </view>
  </Shell>
</template>

<style>
.road-content { max-width: 970px; margin: auto; }
.road-heading { display: flex; align-items: center; justify-content: space-between; margin-bottom: 22px; }
.track-summary { display: flex; align-items: center; padding: 24px 32px; background: linear-gradient(115deg,#e5f7dc,#dbf6ed); border-radius: 24px; gap: 24px; }
.track-image { width: 110px; height: 100px; flex-shrink: 0; }
.summary-detail { flex: 1; }
.track-desc { font-size: 14px; line-height: 1.65; color: #526e5c; margin: 6px 0 14px; }
.bar-count { gap: 12px; font-size: 13px; color: #37754c; }
.bar-count .rail { width: 40%; background: #fff; }
.phase-row { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 12px; margin: 24px 0; }
.phase { padding: 14px 2px; color: #52665a; border: 1px solid #e3ebe1; background: #fff; text-align: center; position: relative; border-radius: 17px; }
.phase.chosen { border: 1px solid #51bf82; box-shadow: inset 0 0 0 1px #51bf82; background: #ebf9ed; color: #137947; }
.phase-week { font-size: 13px; margin-bottom: 5px; }
.phase-name { font-size: 16px; font-weight: 700; }
.phase-check { position: absolute; top: -5px; right: -3px; padding: 2px; border-radius: 50%; background: #27b773; }
.timeline { position: relative; }
.week-stop { position: relative; padding: 0 0 16px 51px; }
.week-stop:not(:last-child)::before { content: ''; position: absolute; border-left: 2px dashed #bcdebf; top: 34px; height: 100%; left: 16px; }
.stop { position: absolute; left: 0; top: 18px; width: 34px; height: 34px; display: flex; justify-content: center; align-items: center; border-radius: 50%; color: #4e9768; background: #e0f1df; font-weight: 700; }
.stop.here,.stop.finished { background: #2ab776; color: #fff; box-shadow: 0 0 0 5px #dcf3e3; }
.week-panel { padding: 0 24px; border-radius: 19px; }
.week-button { width: 100%; min-height: 70px; }
.week-label { gap: 13px; }
.week-num { color: #198557; font-size: 14px; font-weight: 600; white-space: nowrap; }
.week-goal { margin: -4px 0 17px; line-height: 1.7; color: #66786b; }
.lesson-row { width: 100%; padding: 15px 0; border-top: 1px solid #eef2ec; font-size: 16px; }
.lesson-row .chip { flex-shrink: 0; }
.phase-nav { margin-left: 51px; }
.phase-nav .secondary { font-size: 14px; padding: 11px 20px; }
@media screen and (max-width: 760px) {
  .road-heading { display: block; margin-bottom: 15px; }
  .road-heading .tabs { margin-top: 14px; }
  .track-summary { display: block; padding: 18px; border-radius: 18px; position: relative; }
  .track-image { position: absolute; bottom: 8px; right: 14px; width: 74px; height: 65px; }
  .track-desc { font-size: 13px; margin: 6px 0 10px; }
  .bar-count { font-size: 12px; }
  .track-start { display: inline-flex; padding: 9px 17px; font-size: 14px; margin-top: 13px; }
  .phase-row { gap: 5px; margin: 17px 0; }
  .phase { padding: 10px 0; border-radius: 12px; }
  .phase-week { font-size: 11px; }
  .phase-name { font-size: 12px; }
  .week-stop { padding: 0 0 12px 35px; }
  .stop { width: 25px; height: 25px; top: 17px; font-size: 13px; }
  .stop.here,.stop.finished { box-shadow: 0 0 0 3px #dcf3e3; }
  .week-stop:not(:last-child)::before { left: 12px; top: 29px; }
  .week-panel { padding: 0 14px; border-radius: 16px; }
  .week-button { min-height: 59px; gap: 5px; }
  .week-label { gap: 7px; }
  .week-label .item-title { font-size: 14px; text-align: left; }
  .week-num,.week-label .small { font-size: 12px; }
  .week-goal { font-size: 13px; margin: -2px 0 10px; }
  .lesson-row { padding: 13px 0; font-size: 14px; }
  .lesson-row .chip { padding: 3px 6px; }
  .phase-nav { margin-left: 35px; }
}
@media screen and (max-width: 360px) { .road-heading .filter { font-size: 12px; padding: 8px 10px; } }
</style>
