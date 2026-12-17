import { asset } from './asset.js'
import { ref, onBeforeUnmount } from 'vue'
import { onHide } from '@dcloudio/uni-app'

export function useAudio() {
  const playing = ref('')
  let player
  function stop() {
    if (player) {
      player.stop()
      player.destroy()
      player = null
    }
    playing.value = ''
  }
  function listen(id, cue) {
    const key = cue ? id + '@' + cue[0] : id
    const previous = playing.value
    stop()
    if (previous === key) return
    let source = asset('voice/' + id + '.mp3')
    // #ifdef MP-WEIXIN
    if (!id.startsWith('daily-')) source = '/' + id.split('-')[0] + '/voice/' + id + '.mp3'
    // #endif
    const audio = uni.createInnerAudioContext()
    player = audio
    audio.onEnded(() => { if (audio === player) stop() })
    audio.onError(() => {
      if (audio !== player) return
      stop()
      uni.showToast({ title: '暂时无法播放，请重试', icon: 'none' })
    })
    if (cue) {
      audio.startTime = cue[0]
      audio.onTimeUpdate(() => {
        if (audio === player && audio.currentTime >= cue[1]) stop()
      })
    }
    audio.src = source
    playing.value = key
    audio.play()
  }
  onHide(stop)
  onBeforeUnmount(stop)
  return { playing, listen, stop }
}
