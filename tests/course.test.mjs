import test from 'node:test'
import assert from 'node:assert/strict'
import {
  tracks, trackById, lessonsById, dailyPhrases, dateKey, dayOffset,
  phraseFor, streak, firstUnfinished, completed
} from '../src/logic/course.js'
import resources from '../src/data/resources.js'

function checkText(item, fields, label) {
  for (const field of fields) assert.match(item[field], /\S/u, [label, field].join(' '))
}

function checkPair(pair, label) {
  assert.equal(pair.length, 2, label)
  assert.match(pair[0], /[a-z]/i, label)
  assert.match(pair[1], /\p{Script=Han}/u, label)
}

test('课程索引与路线顺序一致，每周覆盖两个考试方向', () => {
  const weeks = { cet: 8, global: 12, life: 16 }
  const tags = { cet: ['通用', '四级', '六级'], global: ['通用', '雅思', '托福'] }
  assert.deepEqual(tracks.map(t => t.id), Object.keys(weeks))
  const ids = []
  for (const track of tracks) {
    assert.equal(trackById[track.id], track)
    checkText(track, ['name', 'note', 'intro'], track.id)
    assert.equal(track.weeks.length, weeks[track.id])
    assert.equal(track.phases.length, 4)
    for (const phase of track.phases) assert.match(phase, /\S/u)
    let index = 0
    for (const [w, week] of track.weeks.entries()) {
      const key = [track.id, w + 1].join('-')
      checkText(week, ['title', 'goal'], key)
      assert.equal(week.lessons.length, 3, key)
      if (tags[track.id]) {
        assert.deepEqual(new Set(week.lessons.map(l => l.tag)), new Set(tags[track.id]), key)
      }
      for (const [n, lesson] of week.lessons.entries()) {
        const id = [key, n + 1].join('-')
        ids.push(id)
        assert.equal(lesson.id, id)
        assert.equal(lesson.track, track.id)
        assert.equal(lesson.week, w + 1)
        assert.equal(lesson.number, n + 1)
        assert.equal(track.lessons[index++], lesson, id)
        assert.equal(lessonsById[id], lesson, id)
      }
    }
    assert.equal(track.lessons.length, index)
  }
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual(Object.keys(lessonsById).sort(), ids.sort())
})

test('每课都有双语例句、词汇、三个不同选项、有效答案、解析和练习', () => {
  for (const lesson of Object.values(lessonsById)) {
    const { id, examples, words, choices, answer } = lesson
    checkText(lesson, ['title', 'tag', 'tip', 'question', 'why', 'task'], id)
    assert.ok(examples.length >= 2 && words.length >= 3, id)
    for (const pair of [...examples, ...words]) checkPair(pair, id)
    assert.equal(choices.length, 3, id)
    for (const choice of choices) assert.match(choice, /\S/u, id)
    assert.equal(new Set(choices.map(s => s.trim())).size, choices.length, id)
    assert.ok(Number.isInteger(answer) && answer >= 0 && answer < choices.length, id)
  }
})

test('每个板块都有 HTTPS 资料，核对日期为真实日历日期或待核对', () => {
  assert.deepEqual(new Set(resources.map(r => r.track)), new Set(tracks.map(t => t.id)))
  for (const resource of resources) {
    const { title, checked, url } = resource
    checkText(resource, ['title', 'provider', 'description', 'url'], resource.track)
    assert.equal(new URL(url).protocol, 'https:', title)
    if (checked !== null) {
      assert.match(checked, /^\d{4}-\d{2}-\d{2}$/, title)
      assert.equal(dateKey(dayOffset(checked, 0)), checked, title)
    }
  }
})

test('本地日期在午夜、月底、跨年、闰日和夏令时切换附近保持正确', () => {
  assert.equal(dateKey(new Date(2026, 0, 2, 0, 1)), '2026-01-02')
  assert.equal(dateKey(new Date(2026, 0, 2, 23, 59)), '2026-01-02')
  for (const [from, delta, to] of [
    ['2026-01-01', -1, '2025-12-31'],
    ['2026-01-31', 1, '2026-02-01'],
    ['2024-03-01', -1, '2024-02-29'],
    ['2025-02-28', 1, '2025-03-01'],
    ['2026-03-07', 2, '2026-03-09'],
    ['2026-11-02', -2, '2026-10-31']
  ]) {
    assert.equal(dateKey(dayOffset(from, delta)), to)
    assert.equal(dateKey(dayOffset(to, -delta)), from)
  }
})

test('每日一句有独立收藏 ID，跨月依次轮换一整轮', () => {
  const start = '2024-02-28'
  assert.ok(dailyPhrases.length > 1)
  const first = dailyPhrases.indexOf(phraseFor(start))
  assert.ok(first >= 0)
  for (const [i, phrase] of dailyPhrases.entries()) {
    checkPair([phrase.en, phrase.zh], phrase.id)
    assert.equal(phrase.id, 'daily-' + (i + 1))
    assert.equal(lessonsById[phrase.id], undefined)
    const key = dateKey(dayOffset(start, i))
    assert.equal(phraseFor(key), dailyPhrases[(first + i) % dailyPhrases.length])
  }
  assert.equal(phraseFor(dateKey(dayOffset(start, dailyPhrases.length))), phraseFor(start))
})

test('连续打卡从今天或昨天回溯，忽略重复、乱序、未来日期，遇到缺口停止', () => {
  const days = ['2025-12-31', '2026-01-02', '2025-12-29', '2025-12-31', '2026-01-01']
  assert.equal(streak([], '2026-01-01'), 0)
  assert.equal(streak(days, '2026-01-01'), 2)
  assert.equal(streak(days, '2026-01-02'), 3)
  assert.equal(streak(days, '2026-01-03'), 3)
  assert.equal(streak(days, '2026-01-04'), 0)
})

test('优先续学本路线未完成的上次课程，全部完成后回到第一课', () => {
  const track = trackById.life
  const [first, second, third] = track.lessons
  assert.equal(firstUnfinished(track, []), first)
  assert.equal(firstUnfinished(track, [first.id], third.id), third)
  assert.equal(firstUnfinished(track, [first.id], first.id), second)
  assert.equal(firstUnfinished(track, [first.id], trackById.cet.lessons[0].id), second)
  assert.equal(firstUnfinished(track, [first.id], 'missing'), second)
  assert.equal(firstUnfinished(track, track.lessons.map(l => l.id), third.id), first)
})

test('按周或整条路线统计已完成课数，重复和其他路线的记录不计入', () => {
  const { lessons, weeks } = trackById.global
  const done = [lessons[0].id, lessons[0].id, weeks[1].lessons[1].id, 'cet-1-1', 'missing']
  assert.equal(completed(lessons, []), 0)
  assert.equal(completed(weeks[0].lessons, done), 1)
  assert.equal(completed(lessons, done), 2)
  assert.equal(completed(lessons, lessons.map(l => l.id)), lessons.length)
})
