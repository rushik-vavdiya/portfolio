import { lazyWithPreload } from '../../utils/lazy.jsx'

// Only one of these is shown at a time, so each is its own file. The portrait is the default and comes with the hero.
export const StudioVisual = lazyWithPreload(() => import('./StudioVisual.jsx'))
export const LaunchVisual = lazyWithPreload(() => import('./LaunchVisual.jsx'))
export const Hoop = lazyWithPreload(() => import('./Hoop.jsx'))

export const preloadVisuals = () => Promise.all([StudioVisual, LaunchVisual, Hoop].map((v) => v.preload()))

// Loads the visual a view of the home page shows, so it can render or hydrate without a gap.
export function preloadVisual(config, mode) {
  const visual = config.heroVisual[mode]
  if (visual === 'studio') return StudioVisual.preload()
  if (visual === 'launch') return LaunchVisual.preload()
  return config.personalInformation.photo ? Promise.resolve() : Hoop.preload()
}
