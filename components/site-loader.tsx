'use client'

import { useEffect, useState, type AnimationEvent } from 'react'

export function SiteLoader() {
  const [active, setActive] = useState(true)

  useEffect(() => {
    document.documentElement.classList.add('loading-active')
    document.body.classList.add('loading-active')

    const finishLoading = () => {
      setActive(false)
      document.documentElement.classList.remove('loading-active')
      document.body.classList.remove('loading-active')
    }

    const exitTimer = window.setTimeout(finishLoading, 3200)

    return () => {
      window.clearTimeout(exitTimer)
      document.documentElement.classList.remove('loading-active')
      document.body.classList.remove('loading-active')
    }
  }, [])

  if (!active) return null

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.animationName !== 'loader-circle-out') return
    setActive(false)
    document.documentElement.classList.remove('loading-active')
    document.body.classList.remove('loading-active')
  }

  return (
    <div
      className="site-loader"
      role="status"
      aria-label="Loading Shree Radhe Krishna Gems and Jewels"
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="site-loader__shutter site-loader__shutter--one" />
      <div className="site-loader__shutter site-loader__shutter--two" />
      <div className="site-loader__brand">
        <span className="site-loader__eyebrow">Shree Radhe Krishna</span>
        <span className="site-loader__name">Gems and Jewels</span>
      </div>
      <div className="site-loader__progress">
        <span />
      </div>
    </div>
  )
}
