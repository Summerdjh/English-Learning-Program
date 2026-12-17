import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

// Our navigation is custom. The H5 default title bar would preload a remote shadow.
const skipHeaderPreload = {
  name: 'skip-h5-shadow-preload',
  enforce: 'pre',
  transform(_, id) {
    if (id.endsWith('/uni-h5/style/framework/shadow.css')) return { code: '', map: null }
  }
}
export default defineConfig({ plugins: [uni(), skipHeaderPreload] })
