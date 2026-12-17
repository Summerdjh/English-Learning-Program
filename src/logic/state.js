import { reactive, computed } from 'vue'
import { trackById, lessonsById, dailyPhrases, dateKey, firstUnfinished, streak } from './course.js'

const KEY = 'yaya.study.v1'

function restore() {
  let record
  try { record = uni.getStorageSync(KEY) } catch { /* 无本地存储时可在本次会话内学习 */ }
  const valid = list => Array.isArray(list) ? [...new Set(list)] : []
  const isLesson = id => !!lessonsById[id]?.title
  return {
    current: trackById[record?.current]?.weeks ? record.current : 'life',
    last: isLesson(record?.last) ? record.last : '',
    done: valid(record?.done).filter(isLesson),
    wrong: valid(record?.wrong).filter(isLesson),
    saved: valid(record?.saved).filter(id => isLesson(id) || dailyPhrases.some(p => p.id === id)),
    days: valid(record?.days).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)),
    visited: valid(record?.visited).filter(isLesson)
  }
}

export const study = reactive(restore())
export const clock = reactive({ today: dateKey() })
export const run = computed(() => streak(study.days, clock.today))
export const currentTrack = computed(() => trackById[study.current])
export const resume = computed(() => firstUnfinished(currentTrack.value, study.done, study.last))

function persist() {
  try {
    uni.setStorageSync(KEY, JSON.parse(JSON.stringify(study)))
  } catch {
    uni.showToast({ title: '本机存储不可用，进度只能暂存', icon: 'none' })
  }
}
export function visit(lesson) {
  study.current = lesson.track
  study.last = lesson.id
  study.visited = [lesson.id, ...study.visited.filter(id => id !== lesson.id)]
  persist()
}
export function toggleSaved(id) {
  const index = study.saved.indexOf(id)
  if (index < 0) study.saved.unshift(id)
  else study.saved.splice(index, 1)
  persist()
  uni.showToast({ title: index < 0 ? '已加入我的收藏' : '已取消收藏', icon: 'none', duration: 1100 })
}
export function markWrong(id) {
  if (!study.wrong.includes(id)) study.wrong.unshift(id)
  persist()
}
export function complete(id) {
  clock.today = dateKey()
  if (!study.done.includes(id)) study.done.push(id)
  if (!study.days.includes(clock.today)) study.days.push(clock.today)
  persist()
}
export function removeWrong(id) {
  study.wrong = study.wrong.filter(item => item !== id)
  persist()
}
export function go(tab, track = '') {
  uni.reLaunch({ url: '/pages/' + tab + '/index' + (track ? '?track=' + track : '') })
}
export function openLesson(lesson, replace = false) {
  const url = '/' + lesson.track + '/lesson?id=' + lesson.id
  if (replace) uni.redirectTo({ url })
  else uni.navigateTo({ url })
}
export function goBack() {
  if (getCurrentPages().length > 1) uni.navigateBack()
  else go('road', study.current)
}
