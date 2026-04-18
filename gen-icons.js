// Generates PWA icons: 180x180 (iOS), 192x192, 512x512
import fs from 'node:fs'
import path from 'node:path'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { html } from 'satori-html'

const ROOT = path.resolve('C:/Projects/creatives')
const FONTS = path.join(ROOT, 'fonts')
const OUT = path.resolve('C:/Projects/creatives/pwa-bot')

const fontBlack = fs.readFileSync(path.join(FONTS, 'Montserrat-Black.ttf'))
const fontBold = fs.readFileSync(path.join(FONTS, 'Montserrat-Bold.ttf'))

function iconMarkup(size) {
  const r = Math.round(size * 0.22)
  const fs1 = Math.round(size * 0.55)
  return html`<div style="display:flex;width:${size}px;height:${size}px;background:linear-gradient(135deg,#128c7e 0%,#25d366 100%);border-radius:${r}px;justify-content:center;align-items:center;color:#fff;font-family:Montserrat;font-weight:900;font-size:${fs1}px;letter-spacing:-2px">W</div>`
}

async function render(size) {
  const svg = await satori(iconMarkup(size), {
    width: size,
    height: size,
    fonts: [
      { name: 'Montserrat', data: fontBlack, weight: 900, style: 'normal' },
      { name: 'Montserrat', data: fontBold, weight: 700, style: 'normal' },
    ],
  })
  const png = new Resvg(svg).render().asPng()
  fs.writeFileSync(path.join(OUT, `icon-${size}.png`), png)
  console.log(`wrote icon-${size}.png`)
}

for (const s of [180, 192, 512]) {
  await render(s)
}
