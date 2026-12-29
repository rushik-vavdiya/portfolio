import { lazy, useState } from 'react'

const RELOADED = 'portfolio-reloaded'

// After an update, a tab left open asks for files that no longer exist. A fresh load of the same
// address fixes that. It is tried once, so a real outage cannot cause a loop.
function reloadOnce(error) {
  try {
    if (Date.now() - Number(sessionStorage.getItem(RELOADED)) < 15000) throw error
    sessionStorage.setItem(RELOADED, Date.now())
  } catch {
    throw error
  }
  window.location.reload()
  return new Promise(() => {})
}

// A lazily loaded component that can also be fetched ahead of time.
export function lazyWithPreload(load) {
  let promise
  let Loaded
  const preload = () =>
    (promise ??= load().then(
      (module) => {
        Loaded = module.default
        return module
      },
      (error) => {
        promise = undefined
        throw error
      },
    ))
  const Lazy = lazy(() => preload().catch(reloadOnce))
  function Component(props) {
    // Keep the type chosen on mount, so a later render never remounts the content.
    const [Inner] = useState(() => Loaded ?? Lazy)
    return <Inner {...props} />
  }
  Component.preload = preload
  Component.isLoaded = () => Boolean(Loaded)
  return Component
}
