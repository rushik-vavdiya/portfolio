// Turns the portrait into particles away from the main thread, so the page stays responsive.
import { place } from './place.js'
import { readTones } from './sketch.js'

self.onmessage = async ({ data }) => {
  try {
    const res = await fetch(data.src)
    if (!res.ok) throw new Error('The picture did not load')
    const picture = await createImageBitmap(await res.blob())
    const points = place(readTones(picture, data.ratio, data.naturalWidth, data.naturalHeight), data.width, data.height)
    self.postMessage(points, [points.buffer])
  } catch {
    // The page then reads the picture itself.
    self.postMessage(null)
  }
}
