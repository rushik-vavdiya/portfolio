// Chooses where every particle of the picture belongs. Lighter parts get more of them.
export function place({ tone, w, h }, width, height) {
  const cell = Math.max(1.2, width / 400)
  const list = []
  for (let row = 0, y = 0; y < height; row++, y += cell * 0.9) {
    for (let x = 0; x < width; x += cell) {
      const px = x + (0.25 + Math.random() * 0.5) * cell + (row % 2) * cell * 0.5
      const py = y + (0.25 + Math.random() * 0.5) * cell
      const t = tone[Math.min(h - 1, Math.floor((py / height) * h)) * w + Math.min(w - 1, Math.floor((px / width) * w))]
      if (t > 0 && Math.random() < 0.5 + t) list.push(px / width, py / height, t, Math.random(), Math.random(), Math.random(), Math.random())
    }
  }
  return new Float32Array(list)
}
