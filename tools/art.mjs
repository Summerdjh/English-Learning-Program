import sharp from 'sharp'
import { readdirSync } from 'node:fs'

for (const file of readdirSync('artwork').filter(f => f.endsWith('.svg'))) {
  const name = file.slice(0, -4)
  await sharp('artwork/' + file, { density: 144 })
    .png({ palette: true, quality: 95, colours: 256, dither: 0.1 })
    .toFile('src/static/' + name + '.png')
}
