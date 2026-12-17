import cet from '../data/cet.js'
import globalExam from '../data/global.js'
import life from '../data/life.js'
import daily from '../data/daily.js'

export const tracks = [
  { id: 'cet', name: '大学四六级', note: '四六级词汇与题型训练', intro: '从校园词汇到限时综合练习，每周各有一节通用、四级和六级课。', weeks: cet, phases: ['词汇与听力', '阅读理解', '写作与翻译', '综合训练'] },
  { id: 'global', name: '雅思托福', note: '听说读写专项提升', intro: '从日常话题进入学术情境，分开练习雅思、托福的表达和理解。', weeks: globalExam, phases: ['建立语感', '理解归纳', '读写表达', '综合运用'] },
  { id: 'life', name: '零基础口语', note: '上班族出国实用英语', intro: '从第一句问好开始，逐步练习出行、生活、社交和工作对话。', weeks: life, phases: ['敢开口', '轻松出行', '日常生活', '职场生活'] }
]

export const trackById = {}
export const lessonsById = {}
for (const track of tracks) {
  trackById[track.id] = track
  track.lessons = []
  track.weeks.forEach((week, w) => {
    week.lessons.forEach((lesson, l) => {
      const id = [track.id, w + 1, l + 1].join('-')
      Object.assign(lesson, { id, track: track.id, week: w + 1, number: l + 1 })
      track.lessons.push(lesson)
      lessonsById[id] = lesson
    })
  })
}

export const dailyPhrases = daily.map(([en, zh], i) => ({ en, zh, id: 'daily-' + (i + 1) }))

// A local calendar day, independent of timezone offset and daylight saving changes.
export function dateKey(date = new Date()) {
  const pad = n => String(n).padStart(2, '0')
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate())
}
export function dayOffset(key, delta) {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d + delta, 12)
}
export function phraseFor(key) {
  const [y, m, d] = key.split('-').map(Number)
  const day = Date.UTC(y, m - 1, d) / 86400000
  return dailyPhrases[day % dailyPhrases.length]
}
export function streak(days, today) {
  let count = 0
  let offset = days.includes(today) ? 0 : -1
  while (days.includes(dateKey(dayOffset(today, offset--)))) count++
  return count
}
export function firstUnfinished(track, done, last) {
  return track.lessons.find(l => l.id === last && !done.includes(l.id))
    || track.lessons.find(l => !done.includes(l.id)) || track.lessons[0]
}
export function completed(lessons, done) {
  return lessons.filter(l => done.includes(l.id)).length
}
