<script setup>
import { asset } from '../../logic/asset.js'
import { computed, ref } from 'vue'
import Shell from '../../components/Shell.vue'
import UiIcon from '../../components/Icon.vue'
import Week from '../../components/Week.vue'
import { dayOffset, dateKey, tracks, phraseFor, completed } from '../../logic/course.js'
import { study, go, openLesson, toggleSaved, currentTrack, resume, clock } from '../../logic/state.js'
import { useAudio } from '../../logic/audio.js'

const { playing, listen, stop } = useAudio()
const offset = ref(0)
const phrase = computed(() => phraseFor(dateKey(dayOffset(clock.today, offset.value))))
const favorite = computed(() => study.saved.includes(phrase.value.id))
const allDone = computed(() => currentTrack.value.lessons.every(l => study.done.includes(l.id)))
const action = computed(() => allDone.value ? '开始复习' : study.last ? '继续学习' : '开始学习')
function switchPhrase() {
  stop()
  offset.value++
}
</script>

<template>
  <Shell tab="home">
    <view class="hero">
      <image class="meadow" mode="scaleToFill" :src="asset('meadow.png')" />
      <image class="plane" mode="aspectFit" :src="asset('plane.png')" />
      <image class="bunny" mode="aspectFit" :src="asset('bunny.png')" />
      <view class="hero-content">
        <view class="greeting inline">{{ study.days.includes(clock.today) ? '今天已打卡啦！' : '今天也要加油呀！' }}<UiIcon name="sparkle" :size="32" /></view>
        <view class="prompt">
          <text>{{ currentTrack.name }} · 第 {{ resume.week }} 周</text>
          <text class="prompt-lesson">{{ resume.title }}</text>
        </view>
        <button class="primary start" @click="openLesson(resume)">
          <UiIcon name="play" filled color="#fff" :size="18" />{{ action }}
        </button>
      </view>
    </view>

    <view class="between route-heading">
      <view class="inline section-title"><UiIcon name="sprout" :size="26" />学习路线</view>
      <button class="inline text-link" @click="go('profile')">学习进度<UiIcon name="right" :size="15" color="#56836a" /></button>
    </view>
    <view class="course-grid">
      <button v-for="item in tracks" :key="item.id" class="course" :class="item.id" @click="go('road', item.id)">
        <image class="course-pic" :src="asset(item.id + '.png')" mode="aspectFit" />
        <view class="course-name">{{ item.name }}</view>
        <view class="course-note">{{ item.note }}</view>
        <view class="course-meta inline">
          <UiIcon name="clock" :size="15" :color="item.id === 'cet' ? '#a77028' : item.id === 'life' ? '#b26654' : '#467caa'" />
          {{ item.weeks.length }} 周<text class="middot">·</text>{{ item.lessons.length }} 课
        </view>
        <view v-if="completed(item.lessons, study.done)" class="course-progress">
          <view class="rail-fill" :style="{width: completed(item.lessons, study.done) / item.lessons.length * 100 + '%'}" />
        </view>
        <view class="course-arrow round"><UiIcon name="arrow" :size="19" :color="item.id === 'cet' ? '#9c621e' : item.id === 'life' ? '#bf685c' : '#4375ad'" /></view>
      </button>
    </view>

    <view class="today-panels">
      <view class="panel phrase-box">
        <view class="between">
          <view class="inline box-title"><UiIcon name="quotes" :size="23" />每日一句</view>
          <button class="inline text-link" @click="switchPhrase"><UiIcon name="swap" color="#779286" :size="16" />换一句</button>
        </view>
        <view class="between phrase-content">
          <view>
            <view class="phrase-en">{{ phrase.en }}</view>
            <view class="phrase-zh muted">{{ phrase.zh }}</view>
          </view>
          <view class="inline phrase-buttons">
            <button class="round listen" aria-label="朗读每日一句" @click="listen(phrase.id)">
              <UiIcon :name="playing ? 'stop' : 'sound'" color="#169760" :size="21" :filled="!!playing" />
            </button>
            <button class="round like" aria-label="收藏每日一句" @click="toggleSaved(phrase.id)">
              <UiIcon name="heart" :color="favorite ? '#f47973' : '#84988a'" :filled="favorite" :size="22" />
            </button>
          </view>
        </view>
      </view>
      <Week />
    </view>
  </Shell>
</template>
<style>
.hero { position: relative; overflow: hidden; border-radius: 30px; height: 275px; background: #def6e6; display: flex; align-items: center; }
.meadow { position: absolute; width: 100%; height: 100%; top: 0; left: 0; }
.bunny { width: 36%; height: 105%; bottom: .8%; position: absolute; right: 8%; }
.plane { position: absolute; width: 15%; height: 40%; top: 21%; left: 42%; }
.hero-content { position: relative; margin-left: 5.3%; }
.greeting { font-size: 38px; font-weight: 900; letter-spacing: 1.6px; color: #1d5038; }
.prompt { font-size: 16px; color: #4b735d; line-height: 1.6; margin: 10px 0 26px; font-weight: 500; }
.prompt-lesson::before { content: '  ·  '; white-space: pre; }
.start { display: inline-flex; padding: 13px 35px; font-size: 17px; gap: 9px; letter-spacing: 1px; }
.route-heading { margin: 30px 0 17px; }
.course-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 20px; }
.course { height: 181px; position: relative; padding: 25px 24px; border-radius: 23px; overflow: hidden; border: 1px solid transparent; display: flex; flex-direction: column; align-items: flex-start; }
.cet { background: linear-gradient(112deg,#fff4cf,#ffecb4); color: #68400e; border-color: #ffe8a9; }
.global { background: linear-gradient(112deg,#e2f3ff,#caeaff); color: #28547e; border-color: #c8e6fb; }
.life { background: linear-gradient(112deg,#ffe9e1,#ffdad1); color: #864736; border-color: #ffd6c9; }
.course-name { font-size: 23px; font-weight: 800; letter-spacing: .7px; position: relative; }
.course-note { font-size: 14px; margin: 6px 0 23px; opacity: .88; position: relative; }
.course-meta { font-weight: 600; font-size: 13px; gap: 5px; background: rgba(255,255,255,.66); padding: 6px 11px; border-radius: 28px; position: relative; }
.middot { margin: 0 1px; }
.course-pic { position: absolute; right: 4.3%; top: 10%; width: 41%; height: 73%; }
.course-arrow { background: rgba(255,255,255,.93); position: absolute; right: 16px; bottom: 13px; width: 31px; height: 31px; }
.course-progress { position: absolute; bottom: 0; height: 4px; left: 5%; right: 5%; }
.today-panels { display: grid; grid-template-columns: 1.42fr 1fr; gap: 20px; margin-top: 25px; }
.phrase-content { margin-top: 17px; min-height: 61px; }
.phrase-en { color: #263e34; font-weight: 700; line-height: 1.32; font-size: 22px; font-family: "Trebuchet MS", "Arial", sans-serif; }
.phrase-zh { font-size: 14px; margin-top: 8px; }
.phrase-buttons { gap: 10px; }
.like { background: #f5f7f5; }
.listen { background: #e4f8ec; }
@media (hover:hover) {
  .course:hover { transform: translateY(-4px); opacity: 1; box-shadow: 0 8px 16px rgba(62,98,73,.08); }
}
@media screen and (max-width: 1050px) {
  .hero { height: 245px; }
  .bunny { width: 39%; bottom: -2%; right: 5%; }
  .greeting { font-size: 32px; }
  .course { height: 162px; padding: 20px 16px; }
  .course-pic { width: 39%; right: 2%; }
  .course-name { font-size: 20px; }
  .course-note { font-size: 13px; }
  .course-grid,.today-panels { gap: 14px; }
  .today-panels { grid-template-columns: 1.24fr 1fr; }
}
@media screen and (max-width: 900px) {
  .hero { height: 215px; }
  .course-pic { top: 27%; width: 36%; height: 53%; right: 1.6%; }
  .course-note { font-size: 12px; margin-bottom: 30px; }
  .course-arrow { width: 23px; height: 23px; bottom: 7px; right: 12px; }
  .course-name { font-size: 19px; }
  .plane { left: 45%; }
}
@media screen and (max-width: 760px) {
  .hero { height: 195px; border-radius: 22px; }
  .plane { display: none; }
  .bunny { width: 47%; right: 2%; bottom: -3%; }
  .hero-content { margin-left: 5%; }
  .greeting { font-size: 26px; letter-spacing: .3px; }
  .prompt { font-size: 14px; margin: 8px 0 15px; }
  .prompt-lesson { display: block; }
  .prompt-lesson::before { content: ''; }
  .start { padding: 10px 20px; font-size: 15px; gap: 6px; }
  .route-heading { margin: 21px 0 12px; }
  .course-grid { display: flex; flex-direction: column; gap: 12px; }
  .course { height: 116px; width: 100%; padding: 12px 18px; border-radius: 19px; }
  .course-name { font-size: 19px; }
  .course-note { margin: 2px 0 8px; font-size: 13px; }
  .course-meta { font-size: 12px; padding: 4px 10px; }
  .course-pic { width: 32%; height: 92%; right: 13%; top: 4%; }
  .course-arrow { top: calc(50% - 14px); width: 28px; height: 28px; right: 13px; }
  .today-panels { grid-template-columns: 1fr; margin-top: 18px; }
  .box-title { font-size: 16px; gap: 6px; }
  .phrase-content,.week-list { margin-top: 12px; }
  .phrase-en { font-size: 18px; }
  .phrase-zh { font-size: 13px; margin-top: 5px; }
  .phrase-buttons { gap: 6px; }
  .phrase-buttons .round { width: 36px; height: 36px; }
}
@media screen and (max-width: 510px) {
  .hero { height: 183px; }
  .meadow { width: 148%; left: -23%; }
  .bunny { width: 56%; height: 85%; right: -4%; bottom: 0; }
  .greeting { font-size: 21px; letter-spacing: 0; }
  .greeting .glyph { width: 21px !important; height: 21px !important; }
  .prompt { font-size: 12px; line-height: 1.65; margin: 7px 0 14px; }
  .prompt-lesson { max-width: 146px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .start { font-size: 14px; padding: 9px 16px; }
}
@media screen and (max-width: 360px) {
  .greeting { font-size: 18px; }
  .course { padding-left: 14px; }
  .course-arrow { right: 9px; }
  .prompt-lesson { max-width: 128px; }
}
</style>
