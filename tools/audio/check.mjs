// Match each MP3 with exactly the English lines used to generate it.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import cet from '../../src/data/cet.js'
import global from '../../src/data/global.js'
import life from '../../src/data/life.js'
import daily from '../../src/data/daily.js'

const folder = new URL('../../src/static/voice/', import.meta.url)
const manifest = JSON.parse(readFileSync(new URL('manifest.json', import.meta.url), 'utf8'))
const expected = new Map()
for (const [track, weeks] of Object.entries({ cet, global, life })) {
  weeks.forEach((week, w) => week.lessons.forEach((lesson, l) => {
    expected.set(`${track}-${w + 1}-${l + 1}.mp3`, lesson.examples.map(([english]) => english))
  }))
}
daily.forEach(([line], i) => expected.set(`daily-${i + 1}.mp3`, [line]))

const errors = []
for (const [name, lines] of expected) {
  const path = new URL(name, folder)
  if (!existsSync(path)) {
    errors.push(`缺少音频 ${name}`)
    continue
  }
  const hash = createHash('sha256').update(JSON.stringify(lines)).update('\0')
    .update(readFileSync(path)).digest('hex')
  if (hash !== manifest[name]) errors.push(`英文原文或音频与生成记录不一致 ${name}`)
}
for (const name of new Set([...readdirSync(folder), ...Object.keys(manifest)])) {
  if (name.endsWith('.mp3') && !expected.has(name)) errors.push(`不再使用的音频或记录 ${name}`)
}
if (errors.length) {
  console.error(errors.join('\n'))
  console.error('请查看 tools/audio/README.md，重新生成有改动的音频并清理已停用的文件。')
  process.exitCode = 1
} else {
  console.log(`已核对 ${expected.size} 个音频文件与对应英文原文。`)
}

const cues = JSON.parse(readFileSync(new URL('../../src/data/dialogue-cues.json', import.meta.url)))
for (const [name, lines] of expected) {
  if (!name.startsWith('life-')) continue
  const ranges = cues[name.slice(0, -4)]
  if (!ranges || ranges.length !== lines.length ||
      !ranges.every(([start, end], i) => start >= 0 && end > start && (!i || start > ranges[i - 1][1]))) {
    throw new Error('请检查对话分句时间 ' + name)
  }
}
