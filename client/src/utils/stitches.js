// Turns a monogram into satin stitches, the way an embroidery machine would fill it.
// Returns [x1, y1, x2, y2, letter, shade] in sewing order.
const ANGLE = -0.42
const LENGTH = 34

export function stitchLetters(text, size, font, gap) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  let px = size * 0.6
  const setFont = () => { ctx.font = `500 ${px}px ${font}` }
  setFont()
  px *= Math.min(1, (size * 0.7) / ctx.measureText(text).width)
  setFont()
  ctx.textBaseline = 'alphabetic'
  const box = ctx.measureText(text)
  const left = (size - box.width) / 2
  const base = size / 2 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2

  const cos = Math.cos(ANGLE)
  const sin = Math.sin(ANGLE)
  const reach = size * 0.75
  const stitches = []

  ;[...text].forEach((letter, index) => {
    ctx.clearRect(0, 0, size, size)
    ctx.fillText(letter, left + ctx.measureText(text.slice(0, index)).width, base)
    const { data } = ctx.getImageData(0, 0, size, size)
    const inside = (x, y) => x >= 0 && y >= 0 && x < size && y < size && data[((y | 0) * size + (x | 0)) * 4 + 3] > 120

    // Sweep parallel lines across the letter and cut each run into stitches.
    let row = 0
    for (let v = -reach; v < reach; v += gap, row++) {
      const at = (u) => [size / 2 + u * cos - v * sin, size / 2 + u * sin + v * cos]
      const line = []
      let start = null
      for (let u = -reach; u <= reach; u += 1.5) {
        const [x, y] = at(u)
        const on = inside(x, y)
        if (on && start === null) start = u
        if (!on && start !== null) {
          // Neighbouring rows break at different points, which gives real satin its grain.
          let from = start
          let to = Math.ceil((start + (row % 3) * (LENGTH / 3) + 1) / LENGTH) * LENGTH - (row % 3) * (LENGTH / 3)
          while (from < u) {
            if (to > u || u - to < 6) to = u
            line.push([...at(from), ...at(to), index, ((row * 37 + line.length * 61) % 100) / 100])
            from = to
            to += LENGTH
          }
          start = null
        }
      }
      stitches.push(...(row % 2 ? line.reverse() : line))
    }
  })
  return stitches
}

export function drawStitch(ctx, [x1, y1, x2, y2, , shade], color, width) {
  const line = (dx, dy, w, style, alpha) => {
    ctx.globalAlpha = alpha
    ctx.strokeStyle = style
    ctx.lineWidth = w
    ctx.beginPath()
    ctx.moveTo(x1 + dx, y1 + dy)
    ctx.lineTo(x2 + dx, y2 + dy)
    ctx.stroke()
  }
  line(1, 1.6, width, '#000', 0.3)
  line(0, 0, width, color, 1)
  // A thin highlight, stronger on some stitches, reads as sheen on the thread.
  line(-0.4, -0.7, width * 0.35, '#fff', 0.1 + shade * 0.3)
  ctx.globalAlpha = 1
}
