<script setup>
import { ref, computed } from 'vue'
import Shell from '../../components/Shell.vue'
import UiIcon from '../../components/Icon.vue'
import resources from '../../data/resources.js'
import { tracks, trackById, lessonsById } from '../../logic/course.js'
import { openLesson, study } from '../../logic/state.js'

const filters = [{ id: '', name: '全部' }, ...tracks]
const selected = ref('')
const keywords = ref('')
const kind = ref('extra')
const limit = ref(12)
const needle = computed(() => keywords.value.trim().toLowerCase())
const matches = (track, values) => (!selected.value || selected.value === track) &&
  [trackById[track].name, ...values].join(' ').toLowerCase().includes(needle.value)
const links = computed(() => resources.filter(r => matches(r.track, [r.provider, r.title, r.description])))
const courses = computed(() => Object.values(lessonsById).filter(l =>
  matches(l.track, [l.title, l.tag, l.tip, ...l.words, ...l.examples, l.task])
))
const shown = computed(() => courses.value.slice(0, limit.value))

function clear() {
  selected.value = ''
  keywords.value = ''
  limit.value = 12
}
function copyLink(url) {
  uni.setClipboardData({
    data: url,
    showToast: false,
    success() { uni.showToast({ title: '网址已复制，请用浏览器打开', icon: 'none' }) },
    fail() { uni.showModal({ title: '请长按复制网址', content: url, showCancel: false }) }
  })
}
</script>

<template>
  <Shell tab="library">
    <view class="library-wrap">
      <view class="lib-head">
        <view class="title">资料库</view>
        <view class="search inline">
          <UiIcon name="search" :size="19" color="#72877c" />
          <input v-model="keywords" class="search-input" placeholder="搜索课程、单词或资料" confirm-type="search" @input="limit = 12" />
          <button v-if="keywords" aria-label="清空搜索" @click="keywords = ''"><UiIcon name="close" :size="18" /></button>
        </view>
      </view>
      <view class="tabs lib-tabs">
        <button v-for="item in filters" :key="item.id" class="filter" :class="{ selected: item.id === selected }" @click="selected = item.id; limit = 12">{{ item.name }}</button>
      </view>
      <view class="inline kinds">
        <button class="lib-kind" :class="{ current: kind === 'extra' }" @click="kind = 'extra'">拓展资料 ({{ links.length }})</button>
        <button class="lib-kind" :class="{ current: kind === 'lessons' }" @click="kind = 'lessons'">内置课程 ({{ courses.length }})</button>
      </view>
      <view v-if="kind === 'extra' && links.length">
        <view class="muted small resource-help">复制链接后在浏览器打开。标有「待核验」的页面暂未确认可用性。</view>
        <view class="resource-grid">
          <view v-for="resource in links" :key="resource.url" class="panel resource">
            <view class="inline resource-source">
              <text :class="'chip ' + resource.track + '-chip'">{{ trackById[resource.track].name }}</text>
              <text>{{ resource.provider }}</text>
            </view>
            <view class="item-title">{{ resource.title }}</view>
            <view class="resource-desc">{{ resource.description }}</view>
            <view class="between resource-foot">
              <text class="small muted">{{ resource.checked ? resource.checked + ' 已核验' : '待核验' }}</text>
              <button class="inline copy" @click="copyLink(resource.url)">
                <UiIcon name="copy" :size="16" color="#19875b" />复制链接
              </button>
            </view>
          </view>
        </view>
      </view>
      <view v-else-if="kind === 'lessons' && shown.length">
        <view class="panel lesson-list">
          <button v-for="item in shown" :key="item.id" class="between lib-lesson" @click="openLesson(item)">
            <view>
              <view class="inline lib-name"><text :class="'chip ' + item.track + '-chip'">{{ item.tag }}</text>{{ item.title }}</view>
              <view class="muted small">{{ trackById[item.track].name }} · 第 {{ item.week }} 周 · 第 {{ item.number }} 课</view>
            </view>
            <UiIcon :name="study.done.includes(item.id) ? 'check' : 'right'" color="#24ad70" :size="18" />
          </button>
        </view>
        <button v-if="limit < courses.length" class="secondary more" @click="limit += 12">加载更多课程</button>
      </view>
      <view v-else class="empty panel">
        <view>没有找到匹配的{{ kind === 'extra' ? '拓展资料' : '内置课程' }}</view>
        <button v-if="kind === 'extra' && courses.length" class="secondary" @click="kind = 'lessons'">查看 {{ courses.length }} 节相关课程</button>
        <button v-else-if="kind === 'lessons' && links.length" class="secondary" @click="kind = 'extra'">查看 {{ links.length }} 条相关资料</button>
        <button v-else class="secondary" @click="clear">清除筛选</button>
      </view>
    </view>
  </Shell>
</template>
<style>
.library-wrap { max-width: 1050px; margin: auto; }
.lib-head { display: flex; align-items: center; justify-content: space-between; }
.search { gap: 11px; width: 340px; padding: 11px 17px; border-radius: 24px; background: #fff; border: 1px solid #dde8de; }
.search-input { min-width: 0; flex: 1; font-size: 15px; }
.lib-tabs { margin: 20px 0 17px; }
.kinds { gap: 26px; margin: 0 0 19px; border-bottom: 1px solid #e1ebe2; }
.lib-kind { font-size: 16px; color: #6b7970; padding: 10px 0; font-weight: 600; border-bottom: 3px solid transparent; }
.lib-kind.current { color: #138854; border-color: #2aba75; }
.resource-help { margin: 0 0 16px; }
.resource-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 16px; }
.resource { display: flex; flex-direction: column; }
.resource-source { gap: 12px; font-size: 13px; color: #66796e; margin-bottom: 14px; }
.cet-chip { background: #fff4d4; color: #936120; }
.global-chip { background: #e2f3ff; color: #2a6a9a; }
.life-chip { background: #ffe7df; color: #a94f3d; }
.resource-desc { color: #5a7064; line-height: 1.75; font-size: 14px; flex: 1; margin: 8px 0 16px; }
.resource-foot { border-top: 1px solid #eef3ed; padding-top: 14px; }
.copy { font-size: 14px; color: #19875b; padding: 8px 13px; border-radius: 20px; background: #edf8ef; font-weight: 600; gap: 5px; }
.lib-lesson { width: 100%; padding: 18px 0; }
.lib-name { font-size: 16px; font-weight: 600; gap: 10px; margin-bottom: 6px; }
.lib-lesson + .lib-lesson { border-top: 1px solid #eaf0e8; }
.lesson-list { padding-top: 2px; padding-bottom: 2px; }
.more { margin: 17px auto; }
@media screen and (max-width: 760px) {
  .lib-head { display: block; }
  .search { width: 100%; margin-top: 14px; }
  .lib-tabs { margin: 14px 0 8px; gap: 5px; }
  .lib-tabs .filter { padding: 8px 10px; }
  .resource-grid { grid-template-columns: 1fr; gap: 13px; }
  .lib-kind { font-size: 15px; }
  .resource-help { font-size: 12px; }
  .resource-source { gap: 8px; }
}
@media screen and (max-width: 370px) {
  .lib-tabs .filter { padding: 7px 6px; font-size: 12px; }
}
</style>
