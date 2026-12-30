function loadForReading(src) {
  return new Promise((resolve, reject) => {
    const img = new window.Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function canRead(img) {
  try {
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 1
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)
    ctx.getImageData(0, 0, 1, 1)
    return true
  } catch {
    return false
  }
}

// The same work on the page itself, for browsers without workers or OffscreenCanvas.
async function readHere(img, ratio, width, height) {
  const [{ readTones }, { place }] = await Promise.all([import('./sketch.js'), import('./place.js')])
  const source = canRead(img) ? img : await loadForReading(img.currentSrc || img.src)
  return place(readTones(source, ratio), width, height)
}

// Starts the worker at once, so it is ready by the time the photo has loaded.
export function createReader() {
  let worker = null
  try {
    if (typeof OffscreenCanvas !== 'undefined' && typeof createImageBitmap !== 'undefined') {
      worker = new Worker(new URL('./portrait.worker.js', import.meta.url), { type: 'module' })
      worker.onerror = () => { worker = null }
    }
  } catch {
    worker = null
  }

  const readInWorker = (job) => new Promise((resolve) => {
    if (!worker) return resolve(null)
    const timer = setTimeout(() => resolve(null), 8000)
    const finish = (points) => {
      clearTimeout(timer)
      resolve(points)
    }
    worker.onmessage = ({ data }) => finish(data)
    worker.onerror = worker.onmessageerror = () => finish(null)
    worker.postMessage(job)
  })

  const stop = () => {
    worker?.terminate()
    worker = null
  }

  return {
    stop,
    async read(img, ratio, width, height) {
      const { naturalWidth, naturalHeight } = img
      const points = naturalWidth ? await readInWorker({ src: img.currentSrc || img.src, naturalWidth, naturalHeight, ratio, width, height }) : null
      stop()
      return points ?? readHere(img, ratio, width, height)
    },
  }
}
