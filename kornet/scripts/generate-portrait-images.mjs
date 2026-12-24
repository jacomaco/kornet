import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
// The original is kept locally only (see .gitignore).
const source = join(root, 'potetniella bilder/bild-på-Sofia-med-fabriksbackgrund-utan-logga.png')
const outputDir = join(root, 'src/assets')

// Source is 3024x4032. The 3:4 crop frames Sofia from head to knee.
const crop = { left: 730, top: 800, width: 1500, height: 2000 }
const widths = [560, 800, 1200]

for (const width of widths) {
  const image = sharp(source)
    .extract(crop)
    .resize(width, Math.round(width * 4 / 3), { fit: 'cover' })

  for (const [format, options] of [
    ['avif', { quality: 50, effort: 6 }],
    ['webp', { quality: 78, effort: 5 }],
  ]) {
    const target = join(outputDir, `sofia-portratt-${width}.${format}`)
    await image.clone().toFormat(format, options).toFile(target)
    console.log(`  ${target.replace(`${root}/`, '')}`)
  }
}
