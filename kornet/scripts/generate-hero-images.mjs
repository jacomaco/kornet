import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(root, 'newHeroBackgroundImmage/korentsStockholmHeroBackground.jpg')
const outputDir = join(root, 'src/assets')

// Source is 4032x3024 (4:3).
// Desktop keeps the skyline and the lilac foreground with a slight top bias.
const desktopCrop = { left: 0, top: 200, width: 4032, height: 2268 }
// Mobile centres on the Riddarholmen spire and the lilacs.
const mobileCrop = { left: 1613, top: 0, width: 2419, height: 3024 }

const desktopWidths = [1280, 1920, 2560]
const mobileWidths = [720, 1080]

async function render(crop, width, height, suffix, format) {
  const pipeline = sharp(source)
    .extract(crop)
    .resize(width, height, { fit: 'cover' })

  const encoders = {
    avif: () => pipeline.avif({ quality: 50, effort: 6 }),
    webp: () => pipeline.webp({ quality: 78, effort: 5 }),
    jpg: () => pipeline.jpeg({ quality: 80, mozjpeg: true }),
  }
  const file = encoders[format]()

  const target = join(outputDir, `stockholm-hero-${suffix}.${format}`)
  await file.toFile(target)
  console.log(`  ${target.replace(`${root}/`, '')}`)
}

await mkdir(outputDir, { recursive: true })

console.log('Desktop 16:9')
for (const width of desktopWidths) {
  await render(desktopCrop, width, Math.round(width * 9 / 16), `${width}`, 'avif')
  await render(desktopCrop, width, Math.round(width * 9 / 16), `${width}`, 'webp')
}
await render(desktopCrop, 1920, 1080, '1920', 'jpg')

console.log('Mobile 4:5')
for (const width of mobileWidths) {
  await render(mobileCrop, width, Math.round(width * 5 / 4), `mobile-${width}`, 'avif')
  await render(mobileCrop, width, Math.round(width * 5 / 4), `mobile-${width}`, 'webp')
}
await render(mobileCrop, 1080, 1350, 'mobile-1080', 'jpg')
