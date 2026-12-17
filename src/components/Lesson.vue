<script setup>
import { asset } from '../logic/asset.js'
import { computed, ref, onMounted, nextTick } from 'vue'
import cues from '../data/dialogue-cues.json'
import Shell from './Shell.vue'
import UiIcon from './Icon.vue'
import { trackById, completed, firstUnfinished } from '../logic/course.js'
import { study, visit, toggleSaved, complete, markWrong, removeWrong, go, openLesson } from '../logic/state.js'
import { useAudio } from '../logic/audio.js'

const props = defineProps({ lesson: { type: Object, required: true } })
const { playing, listen, stop } = useAudio()
const step = ref(0)
const choice = ref(-1)
const translated = ref(true)
const peek = ref(false)
const missed = ref(false)
const lesson = props.lesson
const track = trackById[lesson.track]
const role = ref('B')
const revealed = ref([])
const dialogue = lesson.track === 'life' ? lesson.examples.map(([en, zh], i) => ({
  en, zh, speaker: lesson.speakers?.[i] || (i % 2 ? 'B' : 'A'),
  cue: cues[lesson.id][i], audioKey: lesson.id + '@' + cues[lesson.id][i][0]
})) : []

function swapRole() {
  stop()
  role.value = role.value === 'A' ? 'B' : 'A'
  revealed.value = []
}

const correct = computed(() => choice.value === lesson.answer)
const favorite = computed(() => study.saved.includes(lesson.id))
const count = computed(() => completed(track.lessons, study.done))
const following = computed(() => {
  const current = track.lessons.findIndex(l => l.id === lesson.id)
  return track.lessons.slice(current + 1).find(l => !study.done.includes(l.id)) ||
    firstUnfinished(track, study.done)
})
const labels = ['学习', '练习', '应用']
onMounted(() => visit(lesson))

function switchStep(value) {
  stop()
  step.value = value
  nextTick(() => uni.pageScrollTo({ scrollTop: 0, duration: 0 }))
}
function choose(index) {
  if (choice.value !== -1) return
  choice.value = index
  if (!correct.value) {
    missed.value = true
    markWrong(lesson.id)
  } else if (!missed.value && study.wrong.includes(lesson.id)) {
    removeWrong(lesson.id)
  }
}
function finish() {
  if (!correct.value) return
  complete(lesson.id)
  switchStep(3)
}
</script>

<template>
  <Shell tab="lesson" :title="track.name">
    <view class="lesson-page">
      <view v-if="step < 3">
        <view class="between">
          <view class="lesson-id">第 {{ lesson.week }} 周 · 第 {{ lesson.number }} 课 <text class="chip">{{ lesson.tag }}</text></view>
          <button class="round" aria-label="收藏本课" @click="toggleSaved(lesson.id)">
            <UiIcon name="heart" :color="favorite ? '#f27672' : '#639077'" :size="21" :filled="favorite" />
          </button>
        </view>
        <view class="title lesson-title">{{ lesson.title }}</view>
        <view class="steps">
          <view v-for="(label, idx) in labels" :key="label" class="lesson-progress" :class="{ reached: idx <= step }">
            <view class="strip" />{{ label }}
          </view>
        </view>
      </view>
      <view v-if="step === 0">
        <view class="tip inline"><UiIcon name="bulb" :size="22" color="#d48824" />{{ lesson.tip }}</view>
        <view class="panel sample">
          <view class="between">
            <button class="inline listen-lines" @click="listen(lesson.id)">
              <UiIcon :name="playing ? 'stop' : 'sound'" :filled="!!playing" color="#168658" :size="19" />
              {{ playing ? '停止播放' : lesson.track === 'life' ? '听对话' : '听例句' }}
            </button>
            <button class="text-link" @click="translated = !translated">{{ translated ? '隐藏译文' : '显示译文' }}</button>
          </view>
          <view v-for="(example, index) in lesson.examples" :key="index" class="line">
            <view v-if="lesson.track === 'life'" class="speaker" :class="{ other: dialogue[index].speaker === 'B' }">{{ dialogue[index].speaker }}</view>
            <view>
              <view class="english">{{ example[0] }}</view>
              <view v-if="translated" class="translation">{{ example[1] }}</view>
            </view>
          </view>
        </view>
        <view class="panel words">
          <view class="box-title inline"><UiIcon name="bookmark" color="#3ba675" :size="20" />重点词句</view>
          <view v-for="word in lesson.words" :key="word[0]" class="word-line">
            <text class="word-en">{{ word[0] }}</text><text class="word-zh">{{ word[1] }}</text>
          </view>
        </view>
        <button class="primary next" @click="switchStep(1)">做个练习 <UiIcon name="arrow" color="#fff" :size="17" /></button>
      </view>
      <view v-else-if="step === 1">
        <view class="panel question">
          <view class="question-title">{{ lesson.question }}</view>
          <button v-for="(item, index) in lesson.choices" :key="index" class="choice inline" :class="{ chosenRight: choice === index && correct, chosenWrong: choice === index && !correct }" @click="choose(index)">
            <text class="option">{{ ['A', 'B', 'C'][index] }}</text><text>{{ item }}</text>
          </button>
          <view v-if="choice !== -1" class="feedback" :class="{ incorrect: !correct }">
            <view class="item-title">{{ correct ? '答对啦！' : '再想一想，已加入错题本' }}</view>
            <view>{{ lesson.why }}</view>
          </view>
        </view>
        <view class="lesson-actions">
          <button class="secondary" @click="switchStep(0)">回看课文</button>
          <button v-if="choice !== -1 && !correct" class="primary" @click="choice = -1">再试一次</button>
          <button v-if="correct" class="primary" @click="switchStep(2)">去应用 <UiIcon name="arrow" color="#fff" :size="17" /></button>
        </view>
      </view>
      <view v-else-if="step === 2">
        <view v-if="dialogue.length" class="panel scene">
          <view class="between">
            <view class="box-title inline"><UiIcon name="mic" color="#219566" />分角色练习</view>
            <button class="inline text-link swap-role" @click="swapRole"><UiIcon name="swap" :size="16" color="#27875a" />切换角色</button>
          </view>
          <view class="scene-guide">你是 {{ role }}。听对方说，再按中文提示开口，点「看英文」核对。</view>
          <view v-for="(line, index) in dialogue" :key="index" class="line">
            <view class="speaker" :class="{ other: line.speaker === 'B' }">{{ line.speaker }}</view>
            <view v-if="line.speaker === role && !revealed.includes(index)" class="bubble between mine">
              <text>{{ line.zh }}</text>
              <button class="text-link reveal" @click="revealed.push(index)">看英文</button>
            </view>
            <view v-else class="bubble between" :class="{ mine: line.speaker === role }">
              <view class="english">{{ line.en }}</view>
              <button class="round hear-turn" aria-label="听这一句" @click="listen(lesson.id, line.cue)">
                <UiIcon :name="playing === line.audioKey ? 'stop' : 'sound'" color="#20865a" :size="18" />
              </button>
            </view>
          </view>
        </view>
        <view class="panel task-panel">
          <view class="box-title inline"><UiIcon name="flag" :size="22" color="#2fab70" />试着自己来</view>
          <view class="question-title">{{ lesson.task }}</view>
          <button class="inline text-link" @click="stop(); peek = !peek">
            {{ peek ? '收起参考' : '回顾本课英文' }}
            <UiIcon :name="peek ? 'up' : 'down'" color="#2d8d5c" :size="15" />
          </button>
          <view v-if="peek" class="reference">
            <view v-for="(example, i) in lesson.examples" :key="i" class="english">{{ example[0] }}</view>
            <button class="inline listen-lines" @click="listen(lesson.id)">
              <UiIcon :name="playing === lesson.id ? 'stop' : 'sound'" color="#198852" :size="18" />{{ playing === lesson.id ? '停止播放' : '再听一遍' }}
            </button>
          </view>
        </view>
        <view class="lesson-actions">
          <button class="secondary" @click="switchStep(1)">回看练习</button>
          <button class="primary" @click="finish">完成任务并打卡</button>
        </view>
      </view>
      <view v-else class="panel congrats">
        <image mode="aspectFit" :src="asset('bunny.png')" class="celebrate" />
        <view class="title">{{ count === track.lessons.length ? '完成整条路线啦！' : '本课完成，打卡成功！' }}</view>
        <view class="muted">{{ track.name }} · 已完成 {{ count }} / {{ track.lessons.length }} 课</view>
        <view class="rail"><view class="rail-fill" :style="{width: count / track.lessons.length * 100 + '%'}" /></view>
        <view v-if="missed" class="muted small">本课已收入错题本，下次独立答对就会移出。</view>
        <view class="lesson-actions">
          <button class="secondary" @click="go('road', track.id)">查看路线</button>
          <button v-if="count < track.lessons.length" class="primary" @click="openLesson(following, true)">学习下一课</button>
          <button v-else class="primary" @click="go('profile')">学习记录</button>
        </view>
      </view>
    </view>
  </Shell>
</template>
<style>
.lesson-page { max-width: 744px; margin: auto; }
.lesson-id { color: #61756a; font-size: 14px; font-weight: 500; }
.lesson-id .chip { margin-left: 8px; }
.lesson-title { margin-top: 2px; }
.steps { display: flex; gap: 10px; margin: 18px 0 22px; }
.lesson-progress { flex: 1; text-align: center; font-size: 13px; color: #7c867c; }
.strip { height: 6px; border-radius: 10px; margin-bottom: 7px; background: #e3ebe2; }
.reached { color: #168857; font-weight: 600; }
.reached .strip { background: #3cc183; }
.tip { border-radius: 16px; background: #fff3d6; color: #805825; gap: 11px; padding: 15px 19px; line-height: 1.7; font-size: 15px; }
.sample,.words { margin-top: 15px; }
.listen-lines { gap: 7px; background: #e4f8eb; font-size: 14px; padding: 8px 14px; border-radius: 24px; color: #168658; font-weight: 600; }
.line { margin-top: 18px; display: flex; gap: 11px; }
.speaker { width: 26px; height: 26px; border-radius: 50%; color: #1b8054; background: #e6f6e6; flex-shrink: 0; font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.speaker.other { background: #ffede3; color: #ad5632; }
.english,.word-en { font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 600; word-break: normal; overflow-wrap: anywhere; }
.english { font-size: 19px; line-height: 1.5; }
.translation { margin-top: 3px; color: #6d7a70; line-height: 1.6; font-size: 15px; }
.word-line { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 13px; align-items: center; font-size: 16px; }
.word-zh { font-size: 15px; color: #586f61; }
.next { width: 100%; margin-top: 22px; }
.question-title { font-size: 19px; line-height: 1.65; font-weight: 650; margin-bottom: 18px; }
.choice { gap: 13px; font-size: 16px; width: 100%; border-radius: 16px; padding: 16px; border: 1.5px solid #e1e9e1; margin-top: 12px; line-height: 1.6; }
.option { background: #f2f7f0; border-radius: 10px; flex-shrink: 0; text-align: center; font-weight: 700; color: #527660; width: 30px; line-height: 30px; }
.chosenRight { background: #eaf9ef; border-color: #40be7d; }
.chosenWrong { background: #fff4ed; border-color: #ef957c; }
.feedback { border-radius: 14px; background: #eaf9ef; color: #20794c; padding: 17px; margin-top: 22px; line-height: 1.75; }
.incorrect { color: #a55027; background: #fff4ed; }
.feedback .item-title { margin-bottom: 4px; }
.lesson-actions { display: flex; align-items: flex-start; gap: 14px; margin-top: 24px; }
.lesson-actions .primary { flex: 1; }
.scene { margin-bottom: 16px; }
.scene-guide { font-size: 14px; color: #648072; margin-top: 12px; }
.scene .line { align-items: center; }
.bubble { min-height: 50px; flex: 1; padding: 9px 13px; border-radius: 16px; background: #f1f8ef; }
.bubble.mine { background: #fff3e7; }
.bubble .english { font-size: 16px; }
.hear-turn { width: 32px; height: 32px; background: #fff; }
.reveal { padding: 8px 0 8px 6px; flex-shrink: 0; color: #9a5520; }
.task-panel .question-title { margin: 20px 0; }
.reference { background: #f7faf5; margin-top: 18px; padding: 15px; border-radius: 12px; }
.reference .english { margin-bottom: 10px; font-size: 16px; }
.congrats { margin: 30px auto; text-align: center; max-width: 530px; padding: 34px; }
.celebrate { width: 240px; height: 180px; margin: 0 auto; }
.congrats .title { margin: 12px 0; }
.congrats .rail { margin: 18px 0; }
@media screen and (max-width: 760px) {
  .tip { padding: 12px; font-size: 14px; }
  .line { margin-top: 14px; gap: 9px; }
  .english { font-size: 17px; }
  .translation,.word-zh { font-size: 14px; }
  .word-line { font-size: 15px; }
  .question-title { font-size: 17px; }
  .choice { padding: 12px; font-size: 15px; }
  .lesson-actions { gap: 10px; }
  .lesson-actions .primary,.lesson-actions .secondary { font-size: 15px; padding: 13px 15px; }
  .congrats { padding: 22px 16px; }
}
</style>
