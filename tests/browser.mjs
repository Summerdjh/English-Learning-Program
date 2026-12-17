import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { resolve } from 'node:path'
import { existsSync } from 'node:fs'
import { tracks } from '../src/logic/course.js'

const file = resolve('dist/yaya-english.html')
const site = 'http://127.0.0.1/yaya-english.html'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
})
const errors = []
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  page.setDefaultTimeout(4500)
  page.on('pageerror', err => errors.push(err.message))
  await page.route('**/*', route => {
    if (route.request().url() === site) return route.fulfill({ path: file, contentType: 'text/html' })
    errors.push('Unexpected external request ' + route.request().url().slice(0, 100))
    return route.abort()
  })
  await page.addInitScript(() => {
    window.playedClips = 0
    window.lastAudio = null
    const original = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () {
      window.lastAudio = this
      this.addEventListener('playing', () => window.playedClips++, { once: true })
      return original.call(this)
    }
  })
  const find = s => page.locator(s).last()
  const click = s => find(s).click()
  const shows = s => find(s).waitFor({ state: 'visible' })
  const tab = name => page.locator('.mobile-tab').filter({ hasText: name }).last().click()
  await page.goto(site)
  await shows('.course')
  for (const width of [320, 375, 390, 600, 768, 1024, 1366, 390]) {
    await page.setViewportSize({ width, height: 844 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    assert.equal(await page.locator('.course').count(), 3)
    assert.equal(await page.locator('.course').evaluateAll(nodes => nodes.every(node => node.scrollHeight <= node.clientHeight + 1)), true)
  }
  console.log('首页布局通过')
  await click('.listen')
  await page.waitForFunction(() => window.playedClips >= 1)
  await click('.like')
  const first = await find('.phrase-en').textContent()
  await click('.phrase-box .text-link')
  assert.notEqual(first, await find('.phrase-en').textContent())
  await click('.start')
  await shows('.lesson-title')
  await click('[aria-label="收藏本课"]')
  await click('.listen-lines')
  await page.waitForFunction(() => window.playedClips >= 2)
  await click('.sample .text-link')
  assert.equal(await page.locator('.translation').count(), 0)
  await click('.next')
  await page.locator('.choice').nth(0).click()
  await shows('.incorrect')
  await click('.lesson-actions .primary')
  await page.locator('.choice').nth(1).click()
  await shows('.chosenRight')
  await click('.lesson-actions .primary')
  await shows('.scene')
  await click('.swap-role')
  await page.locator('.hear-turn').first().click()
  await page.waitForFunction(() => window.playedClips >= 3)
  await page.waitForFunction(() => window.lastAudio.currentTime > 1.4 && window.lastAudio.currentTime < 3.5)
  await page.waitForFunction(() => window.lastAudio.paused, undefined, { timeout: 3300 })
  await click('.reveal')
  await shows('.mine .english')
  await click('.task-panel .text-link')
  await shows('.reference')
  await click('.lesson-actions .primary')
  await shows('.congrats')
  await click('.lesson-actions .primary')
  await page.getByText(tracks[2].lessons[1].title, { exact: true }).waitFor()
  await click('.back')
  await shows('.start')
  await page.reload()
  await shows('.start')
  assert.match(await find('.streak').innerText(), /1 天/)
  assert.equal(await find('.prompt-lesson').innerText(), tracks[2].lessons[1].title)
  console.log('每日一句、朗读、译文、答错重试、打卡、下一课、刷新续学通过')
  await tab('我的')
  await shows('.my-tabs')
  await page.locator('.my-tabs .filter').nth(1).click()
  await shows('.my-lesson')
  assert.equal(await page.locator('.my-entry').count(), 2)
  await click('[aria-label="取消收藏"]')
  assert.equal(await page.locator('.my-entry').count(), 1)
  await page.locator('.my-tabs .filter').nth(2).click()
  await shows('.wrong-help')
  await click('.my-lesson')
  await click('.next')
  await page.locator('.choice').nth(1).click()
  await click('.back')
  await shows('.empty')
  console.log('收藏和错题本通过')
  await tab('资料库')
  await shows('.resource')
  await page.locator('.lib-tabs .filter').nth(1).click()
  assert.ok(await page.locator('.resource').count() > 0)
  await page.locator('.search input').fill('scholarship')
  await click('.lib-kind:last-child')
  await shows('.lib-lesson')
  await page.locator('.lib-lesson').first().click()
  await shows('.lesson-page')
  assert.match(await find('.lesson-title').innerText(), /申请/)
  await click('.back')
  await shows('.lib-head')
  console.log('资料库筛选、英文搜索、课程跳转通过')
  for (const t of tracks) {
    await tab('首页')
    await click('.course.' + t.id)
    await shows('.track-summary')
    assert.match(await find('.track-summary').innerText(), new RegExp(t.weeks.length + ' 周计划'))
    await page.locator('.phase').last().click()
    await page.locator('.week-button').last().click()
    await page.locator('.lesson-row').last().click()
    await shows('.lesson-title')
    assert.equal(await find('.lesson-title').innerText(), t.lessons.at(-1).title)
    await click('.back')
    await shows('.road-heading')
  }
  await page.locator('.road-heading .filter').first().click()
  assert.match(await find('.phase.chosen').innerText(), /7–8/)
  console.log('三条路线、阶段与周次切换、独立续学通过')
  assert.deepEqual(errors, [])
  console.log('单文件体验版未请求外部资源，无页面脚本异常')
} catch (error) {
  console.error(errors)
  const page = browser.contexts()[0]?.pages()[0]
  if (page) console.error((await page.locator('body').innerText()).slice(0, 500))
  throw error
} finally {
  await browser.close()
}
