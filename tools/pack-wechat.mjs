import { mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = 'dist/build/mp-weixin'
const app = JSON.parse(readFileSync(join(dir, 'app.json')))
const roots = (app.subPackages || app.subpackages).map(s => s.root.replace(/\/$/, ''))
const voices = join(dir, 'static', 'voice')
for (const root of roots) {
  const target = join(dir, root, 'voice')
  mkdirSync(target, { recursive: true })
  for (const file of readdirSync(voices)) {
    if (file.startsWith(root + '-')) renameSync(join(voices, file), join(target, file))
  }
}
function size(path, skip = []) {
  const stats = statSync(path)
  if (!stats.isDirectory()) return stats.size
  return readdirSync(path).reduce((sum, name) => sum + (skip.includes(name) ? 0 : size(join(path, name))), 0)
}
const configPath = join(dir, 'project.config.json')
const config = JSON.parse(readFileSync(configPath, 'utf8'))
config.projectname = 'yaya-english'
// The course illustrations and audio filenames are assembled dynamically.
config.setting.ignoreUploadUnusedFiles = false
config.setting.ignoreDevUnusedFiles = false
if (process.env.WECHAT_APPID) {
  if (!/^wx[a-f0-9]{16}$/i.test(process.env.WECHAT_APPID)) throw new Error('请检查微信 AppID')
  config.appid = process.env.WECHAT_APPID
}
writeFileSync(configPath, JSON.stringify(config, null, 2))
for (const root of ['main', ...roots]) {
  const bytes = root === 'main' ? size(dir, roots) : size(join(dir, root))
  console.log(root, Math.ceil(bytes / 1024) + ' KiB')
  if (bytes > 2 * 1024 * 1024) throw new Error(root + ' 分包超出 2 MiB，请优化资源大小')
}
