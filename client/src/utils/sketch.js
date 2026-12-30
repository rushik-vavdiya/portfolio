// Reads how light each part of a photo is, so it can be rebuilt from particles.
const W = 576

// Average of the square around every pixel, in the same time for any radius.
function blur(src, w, h, r) {
  const sum = new Float64Array((w + 1) * (h + 1))
  for (let y = 0; y < h; y++) {
    let row = 0
    for (let x = 0; x < w; x++) {
      row += src[y * w + x]
      sum[(y + 1) * (w + 1) + x + 1] = sum[y * (w + 1) + x + 1] + row
    }
  }
  const out = new Float32Array(w * h)
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - r)
    const y1 = Math.min(h, y + r + 1)
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - r)
      const x1 = Math.min(w, x + r + 1)
      out[y * w + x] = (sum[y1 * (w + 1) + x1] - sum[y0 * (w + 1) + x1] - sum[y1 * (w + 1) + x0] + sum[y0 * (w + 1) + x0]) / ((x1 - x0) * (y1 - y0))
    }
  }
  return out
}

// `ratio` is width / height of the frame, filled like `object-fit: cover; object-position: top`.
// Returns a tone from 0 (empty) to 1 for every pixel. Throws when the browser may not read the image.
// Runs on the page or in a worker, where the picture is a bitmap and its shown size is passed in.
export function readTones(img, ratio, naturalWidth = img.naturalWidth, naturalHeight = img.naturalHeight) {
  const w = W
  const h = Math.round(W / ratio)
  const canvas = typeof document === 'undefined' ? new OffscreenCanvas(w, h) : document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const scale = Math.max(w / naturalWidth, h / naturalHeight)
  ctx.drawImage(img, (w - naturalWidth * scale) / 2, 0, naturalWidth * scale, naturalHeight * scale)
  const { data } = ctx.getImageData(0, 0, w, h)
  const gray = new Float32Array(w * h)
  const solid = new Float32Array(w * h)
  for (let i = 0; i < gray.length; i++) {
    solid[i] = data[i * 4 + 3] / 255
    gray[i] = (data[i * 4] * 0.299 + data[i * 4 + 1] * 0.587 + data[i * 4 + 2] * 0.114) * solid[i]
  }

  // The top and upper sides show the background. When it is dark, it is left out.
  let clear = 0
  let bright = 0
  let n = 0
  const look = (x, y) => { clear += solid[y * w + x] < 0.15; bright += gray[y * w + x]; n++ }
  for (let x = 0; x < w; x += 3) look(x, 2)
  for (let y = 0; y < h / 2; y += 3) { look(2, y); look(w - 3, y) }
  const level = clear / n > 0.7 || bright / n > 70 ? -1 : bright / n + 7

  const near = blur(gray, w, h, 3)
  const wide = blur(gray, w, h, 14)
  const body = blur(solid, w, h, 5)
  const inside = (i) => solid[i] > 0.5 && near[i] > level
  const values = []
  for (let i = 0; i < gray.length; i += 7) if (inside(i)) values.push(gray[i])
  values.sort((a, b) => a - b)
  const low = values[Math.floor(values.length * 0.02)] ?? 0
  const high = values[Math.floor(values.length * 0.995)] ?? 255
  const tone = new Float32Array(w * h)
  for (let i = 0; i < tone.length; i++) {
    if (!inside(i)) continue
    const base = Math.max(0, (gray[i] - low) / (high - low || 1)) ** 0.82
    // Fine and broad detail are lifted, so strands of hair and knitted cloth show in the shadows.
    const fine = (gray[i] - near[i]) / (near[i] + 24)
    const broad = (near[i] - wide[i]) / (wide[i] + 30)
    // A thin edge of light separates dark hair and clothes from the page.
    const rim = Math.max(0, 1 - body[i]) * 0.55
    tone[i] = Math.min(1, Math.max(0.05, base + fine * 0.4 + broad * 0.3 + rim))
  }
  return { tone, w, h }
}
