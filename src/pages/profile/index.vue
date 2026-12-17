<script setup>
import { asset } from '../../logic/asset.js'
import { ref, computed } from 'vue'
import Shell from '../../components/Shell.vue'
import UiIcon from '../../components/Icon.vue'
import { completed, tracks, trackById, lessonsById, dailyPhrases } from '../../logic/course.js'
import { study, run, go, openLesson, toggleSaved } from '../../logic/state.js'
import { useAudio } from '../../logic/audio.js'

const options = [
  { key: 'visited', name: '最近学习', empty: '从一节喜欢的课开始吧。' },
  { key: 'saved', name: '我的收藏', empty: '点课程或每日一句旁的爱心，就能在这里找到它。' },
  { key: 'wrong', name: '错题本', empty: '答错的练习会保存在这里，方便下次再练。' }
]
const index = ref(0)
const { playing, listen, stop } = useAudio()
const list = computed(() => study[options[index.value].key].map(id => lessonsById[id] || dailyPhrases.find(item => item.id === id)))
</script>

<template>
  <Shell tab="profile">
    <view class="profile-content">
      <view class="title">我的学习</view>
      <view class="my-summary">
        <image mode="aspectFit" class="my-bunny" :src="asset('bunny.png')" />
        <view class="stat"><view class="stat-num">{{ run }}</view>连续打卡 (天)</view>
        <view class="stat"><view class="stat-num">{{ study.days.length }}</view>累计学习 (天)</view>
        <view class="stat"><view class="stat-num">{{ study.done.length }}</view>完成课程 (节)</view>
      </view>
      <view class="profile-grid">
        <view class="panel">
          <view class="box-title inline"><UiIcon name="sprout" :size="23" />学习进度</view>
          <button v-for="track in tracks" :key="track.id" class="progress-link inline" @click="go('road', track.id)">
            <image mode="aspectFit" class="my-course" :src="asset(track.id + '.png')" />
            <view class="my-progress">
              <view class="between"><text class="progress-name">{{ track.name }}</text>
                <text class="small muted">{{ completed(track.lessons, study.done) }}/{{ track.lessons.length }} 课</text>
              </view>
              <view class="rail"><view class="rail-fill" :style="{width: completed(track.lessons, study.done) / track.lessons.length * 100 + '%'}" /></view>
            </view>
            <UiIcon name="right" :size="15" color="#80a18b" />
          </button>
        </view>

        <view class="panel">
          <view class="tabs my-tabs">
            <button v-for="(type, idx) in options" :key="type.key" class="filter" :class="{ selected: idx === index }" @click="stop(); index = idx">{{ type.name }}</button>
          </view>
          <view v-if="!list.length" class="empty">
            <view>{{ options[index].empty }}</view>
            <button class="secondary" @click="go('road')">去学习</button>
          </view>
          <view v-else>
            <view v-if="index === 2" class="small muted wrong-help">重新学习并一次答对，这道题就会自动移出。</view>
            <view v-for="item in list" :key="item.id" class="between my-entry">
              <button v-if="item.track" class="my-lesson" @click="openLesson(item)">
                <view class="item-title">{{ item.title }}</view>
                <view class="muted small my-lesson-meta">{{ trackById[item.track].name }} · 第 {{ item.week }} 周 · {{ study.done.includes(item.id) ? '已完成' : '学习中' }}</view>
              </button>
              <button v-else class="my-lesson inline" @click="listen(item.id)">
                <UiIcon :name="playing === item.id ? 'stop' : 'sound'" :size="20" color="#159864" />
                <view><view class="item-title">{{ item.en }}</view><view class="muted small my-lesson-meta">{{ item.zh }}</view></view>
              </button>
              <button v-if="index === 1" aria-label="取消收藏" class="round" @click="toggleSaved(item.id)">
                <UiIcon name="heart" color="#f47973" filled :size="20" />
              </button>
              <button v-else aria-label="打开课程" class="round" @click="openLesson(item)">
                <UiIcon name="right" color="#159864" :size="17" />
              </button>
            </view>
          </view>
        </view>
      </view>
      <view class="small local-note muted">进度和收藏保存在本机。清除缓存或更换设备后，记录可能丢失。</view>
    </view>
  </Shell>
</template>
<style>
.profile-content { max-width: 1000px; margin: auto; }
.my-summary { display: flex; align-items: center; justify-content: space-evenly; border-radius: 24px; background: linear-gradient(120deg,#e1f6e7,#edf8d7); padding: 9px 18px; margin: 20px 0; }
.my-bunny { width: 170px; height: 126px; }
.stat { text-align: center; font-size: 14px; color: #47644e; padding: 0 12px; }
.stat-num { font-size: 30px; font-weight: 800; color: #1b8051; margin-bottom: 4px; }
.profile-grid { display: grid; grid-template-columns: .91fr 1.12fr; gap: 20px; align-items: start; }
.progress-link { width: 100%; gap: 16px; margin-top: 23px; }
.my-course { width: 60px; height: 55px; }
.my-progress,.my-lesson { flex: 1; }
.progress-name { font-size: 16px; font-weight: 600; }
.my-progress .rail { margin-top: 10px; }
.my-tabs { margin-bottom: 10px; }
.my-tabs .filter { font-size: 14px; padding: 8px 15px; }
.my-entry { padding: 16px 0; }
.my-entry + .my-entry { border-top: 1px solid #edf1ec; }
.my-lesson { gap: 11px; }
.my-lesson-meta { margin-top: 5px; }
.wrong-help { margin-top: 18px; }
.local-note { text-align: center; margin: 20px 0 8px; }
@media screen and (max-width: 760px) {
  .my-summary { margin: 16px 0; padding: 18px 4px; border-radius: 18px; }
  .my-bunny { display: none; }
  .stat { font-size: 12px; padding: 0; }
  .stat-num { font-size: 24px; }
  .profile-grid { grid-template-columns: 1fr; gap: 16px; }
  .my-tabs .filter { padding: 8px 10px; font-size: 13px; }
  .my-course { width: 47px; height: 42px; }
  .progress-link { margin-top: 17px; gap: 11px; }
  .progress-name { font-size: 15px; }
  .my-progress .rail { height: 6px; }
  .local-note { font-size: 12px; line-height: 1.6; }
}
@media screen and (max-width: 360px) {
  .my-tabs .filter { padding: 7px 8px; font-size: 12px; }
}
</style>
