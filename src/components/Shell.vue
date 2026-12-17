<script setup>
import { asset } from '../logic/asset.js'
import { ref } from 'vue'
import { go, goBack, run } from '../logic/state.js'
import UiIcon from './Icon.vue'

defineProps({ tab: String, title: String })
const tabs = [
  { key: 'home', name: '首页' }, { key: 'road', name: '学习路线' },
  { key: 'library', name: '资料库' }, { key: 'profile', name: '我的' }
]
const topStyle = ref({})
// #ifdef MP-WEIXIN
const menu = wx.getMenuButtonBoundingClientRect()
const windowInfo = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
const status = windowInfo.statusBarHeight || 20
const validMenu = menu?.left > 0 && menu.top >= status && menu.bottom > menu.top
topStyle.value = {
  paddingTop: status + 'px',
  paddingRight: (validMenu ? windowInfo.windowWidth - menu.left : 96) + 'px',
  height: (validMenu ? menu.bottom + menu.top - status : status + 44) + 'px'
}
// #endif
</script>

<template>
  <view class="shell" :class="{ 'in-lesson': tab === 'lesson' }">
    <view class="header">
      <view class="frame top" :style="topStyle">
        <button v-if="tab === 'lesson'" class="back inline" @click="goBack">
          <UiIcon name="left" :size="18" />{{ title }}
        </button>
        <button v-else class="brand inline" @click="tab !== 'home' && go('home')">
          <image :src="asset('logo.png')" mode="aspectFit" class="logo" />
          <text>芽芽英语</text>
        </button>
        <view v-if="tab !== 'lesson'" class="navbar">
          <button v-for="item in tabs" :key="item.key" class="navlink inline" :class="{ active: item.key === tab }" @click="tab !== item.key && go(item.key)">
            <UiIcon :name="item.key" :color="item.key === tab ? '#169766' : '#6b756f'" :size="21" />{{ item.name }}
          </button>
        </view>
        <view class="inline head-user">
          <button class="streak inline" @click="tab !== 'profile' && go('profile')">
            <UiIcon name="fire" :size="20" />
            <text>连续 {{ run }} 天</text>
          </button>
          <button v-if="tab !== 'lesson'" class="avatar" aria-label="我的学习" @click="tab !== 'profile' && go('profile')">
            <image :src="asset('logo.png')" mode="aspectFit" class="avatar-img" />
          </button>
        </view>
      </view>
    </view>
    <view class="frame main">
      <slot />
    </view>
    <view v-if="tab !== 'lesson'" class="mobile-nav">
      <button v-for="item in tabs" :key="item.key" class="mobile-tab" :class="{ active: item.key === tab }" @click="tab !== item.key && go(item.key)">
        <UiIcon :name="item.key" :color="item.key === tab ? '#159865' : '#78837e'" :size="23" />
        <text>{{ item.name }}</text>
      </button>
    </view>
  </view>
</template>

<style>
.frame { max-width: 1140px; width: 90%; margin: 0 auto; }
.header { background: #fff; border-bottom: 1px solid #edf1ea; }
.top { height: 78px; display: flex; align-items: center; justify-content: space-between; }
.brand { font-size: 24px; letter-spacing: .6px; color: #217950; font-weight: 900; gap: 9px; }
.logo { width: 45px; height: 49px; }
.navbar { display: flex; height: 100%; gap: 12px; align-items: center; }
.navlink { gap: 8px; font-size: 16px; color: #5d685f; font-weight: 600; padding: 12px 20px; border-radius: 24px; }
.navlink.active { background: #e6f7ec; }
.active { color: #15895a; }
.head-user { gap: 18px; }
.streak { background: #fff5e5; color: #bd6319; padding: 8px 14px 8px 10px; font-size: 14px; gap: 5px; font-weight: 700; border-radius: 25px; }
.avatar { width: 42px; height: 42px; border-radius: 50%; background: #ffddad; display: flex; align-items: flex-end; justify-content: center; }
.avatar-img { width: 35px; height: 38px; transform: rotate(8deg); }
.back { font-size: 17px; font-weight: 700; gap: 6px; }
.main { padding: 30px 0 44px; }
.mobile-nav { display: none; }
@media screen and (max-width: 960px) {
  .navlink { padding: 10px 12px; font-size: 14px; }
  .navbar { gap: 0; }
  .frame { width: 93%; }
  .head-user { gap: 8px; }
}
@media screen and (max-width: 760px) {
  .navbar,.avatar { display: none; }
  .top { height: 61px; }
  .brand { font-size: 20px; gap: 6px; }
  .logo { width: 36px; height: 38px; }
  .streak { font-size: 12px; padding: 5px 10px 5px 6px; gap: 3px; }
  .frame { width: calc(100% - 32px); }
  .main { padding: 16px 0 calc(90px + env(safe-area-inset-bottom)); }
  .mobile-nav { display: flex; justify-content: space-around; position: fixed; z-index: 40; bottom: 0; left: 0; right: 0; background: #fff; padding: 8px 0 calc(7px + env(safe-area-inset-bottom)); box-shadow: 0 -2px 18px rgba(36,68,48,.055); border-radius: 22px 22px 0 0; }
  .mobile-tab { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; width: 24%; color: #77817b; }
  .mobile-tab.active { color: #148957; }
  .in-lesson .main { padding-bottom: calc(32px + env(safe-area-inset-bottom)); }
}
@media screen and (max-width: 360px) {
  .brand { font-size: 17px; gap: 3px; }
  .logo { width: 29px; height: 32px; }
  .streak { padding: 4px 7px 4px 4px; font-size: 11px; }
  .back { font-size: 14px; gap: 2px; }
}
</style>
