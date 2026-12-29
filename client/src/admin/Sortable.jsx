import { useRef, useState } from 'react'
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react'
import { cn } from '../utils/cn.js'

export const iconButton = 'flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-line bg-card text-ink hover:border-ink disabled:cursor-default disabled:opacity-30'

// Drag to reorder with a mouse, pen or finger. The arrow buttons do the same from the keyboard.
export function useSortable(count, onMove) {
  const list = useRef(null)
  const [drag, setDrag] = useState(null)

  const start = (index) => (event) => {
    if (event.button !== 0) return
    event.preventDefault()
    const handle = event.currentTarget
    handle.setPointerCapture(event.pointerId)
    let to = index
    setDrag({ from: index, to })
    const move = (e) => {
      const items = [...list.current.children]
      const found = items.findIndex((el) => {
        const r = el.getBoundingClientRect()
        return e.clientY < r.top + r.height / 2
      })
      const slot = found === -1 ? count : found
      to = slot > index ? slot - 1 : slot
      setDrag((d) => (d && d.to !== to ? { from: index, to } : d))
      if (e.clientY < 80) window.scrollBy(0, -12)
      else if (e.clientY > window.innerHeight - 80) window.scrollBy(0, 12)
    }
    const end = (e) => {
      handle.removeEventListener('pointermove', move)
      handle.removeEventListener('pointerup', end)
      handle.removeEventListener('pointercancel', end)
      setDrag(null)
      if (e.type === 'pointerup' && to !== index) onMove(index, to)
    }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', end)
    handle.addEventListener('pointercancel', end)
  }

  const itemClass = (i) => cn(
    drag?.from === i && 'opacity-50',
    drag && drag.to === i && drag.from !== i && (drag.to < drag.from ? 'shadow-[0_-3px_0_var(--accent)]' : 'shadow-[0_3px_0_var(--accent)]'),
  )

  const handle = (i, label) => (
    <span onPointerDown={start(i)} title={`Drag to reorder ${label}`} aria-hidden="true" className="flex h-10 w-7 shrink-0 cursor-grab touch-none items-center justify-center text-faint hover:text-ink active:cursor-grabbing">
      <GripVertical className="size-4" />
    </span>
  )

  const arrows = (i, label) => (
    <>
      <button type="button" className={iconButton} disabled={i === 0} onClick={() => onMove(i, i - 1)} aria-label={`Move ${label} up`}><ArrowUp className="size-4" aria-hidden="true" /></button>
      <button type="button" className={iconButton} disabled={i === count - 1} onClick={() => onMove(i, i + 1)} aria-label={`Move ${label} down`}><ArrowDown className="size-4" aria-hidden="true" /></button>
    </>
  )

  return { list, itemClass, handle, arrows }
}

export function moved(items, from, to) {
  const next = [...items]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}
