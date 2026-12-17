<script setup>
import { onShow } from '@dcloudio/uni-app'
import { clock } from './logic/state.js'
import { dateKey } from './logic/course.js'

onShow(() => { clock.today = dateKey() })
</script>
<style>
@import './styles.css';
</style>
