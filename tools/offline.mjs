// Put the H5 build and its media into one file that runs locally without an HTTP server.
import { build } from 'esbuild'
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const dir = 'dist/build/h5'
const html = readFileSync(join(dir, 'index.html'), 'utf8')
const entry = html.match(/src="\/([^"]+\.js)"/)[1]
const cssFiles = readdirSync(join(dir, 'assets')).filter(f => f.endsWith('.css'))
const cssOrder = f => f.startsWith('uni.') ? 0 : f.startsWith('index-') ? 1 : 2
cssFiles.sort((a, b) => cssOrder(a) - cssOrder(b))
const styles = cssFiles.map(f => readFileSync(join(dir, 'assets', f), 'utf8')).join('\n')
const result = await build({
  entryPoints: [join(dir, entry)],
  bundle: true,
  write: false,
  format: 'iife',
  minify: true,
  target: 'es2020',
  plugins: [{
    name: 'skip-separate-chunk-preloads',
    setup(builder) {
      builder.onLoad({ filter: /\.js$/ }, args => ({
        contents: readFileSync(args.path, 'utf8').replace(/__vite__mapDeps\(\[[\d, ]*\]\)/g, '[]'),
        loader: 'js'
      }))
    }
  }]
})
const media = {}
const folder = join(dir, 'static')
for (const file of readdirSync(folder, { recursive: true })) {
  const mime = file.endsWith('.mp3') ? 'audio/mpeg' : file.endsWith('.png') ? 'image/png' : ''
  if (mime) media[file.replaceAll('\\', '/')] = 'data:' + mime + ';base64,' + readFileSync(join(folder, file)).toString('base64')
}
const code = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const packed = html
  .replace(/<link [^>]+>|<script [^>]+><\/script>/g, '')
  .replace('</head>', () => '<link rel="icon" href="' + media['logo.png'] + '"><style>' + styles + '</style></head>')
  .replace('</body>', () => '<script>window.yayaMedia=' + JSON.stringify(media) + ';' + code + '</script></body>')
writeFileSync('dist/yaya-english.html', packed)
console.log('已生成单文件体验版 dist/yaya-english.html')
