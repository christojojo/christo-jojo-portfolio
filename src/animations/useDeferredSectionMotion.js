import { useEffect, useState } from 'react'

/**
 * Defers below-the-fold GSAP / ScrollTrigger initialization on compact viewports
 * until the user scrolls or navigates, eliminating unused main-thread work and
 * synchronous layout reads during initial Hero load while preserving desktop behavior.
 */
export function useDeferredSectionMotion(sectionRef) {
  const [ready, setReady] = useState(() => {
    if (typeof window === 'undefined') return true
    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches
    return (
      window.innerWidth >= 768 ||
      window.scrollY > 10 ||
      Boolean(reducedMotion) ||
      Boolean(window.location.hash)
    )
  })

  useEffect(() => {
    if (ready || typeof window === 'undefined') return

    let armed = false
    let observer = null
    let cancelled = false

    const observeSection = () => {
      if (cancelled || armed) return
      armed = true

      const node = sectionRef.current
      if (!node || typeof IntersectionObserver === 'undefined') {
        setReady(true)
        return
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setReady(true)
            observer?.disconnect()
          }
        },
        { rootMargin: '280px 0px' },
      )
      observer.observe(node)
    }

    const onFirstIntent = () => {
      observeSection()
      if (window.scrollY > 10) {
        cleanupListeners()
      }
    }

    const onHashChange = () => {
      setReady(true)
      cleanupListeners()
    }

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setReady(true)
        cleanupListeners()
      }
    }

    function cleanupListeners() {
      window.removeEventListener('scroll', onFirstIntent)
      window.removeEventListener('touchstart', onFirstIntent)
      window.removeEventListener('wheel', onFirstIntent)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('resize', onResize)
    }

    window.addEventListener('scroll', onFirstIntent, { passive: true })
    window.addEventListener('touchstart', onFirstIntent, { passive: true, once: true })
    window.addEventListener('wheel', onFirstIntent, { passive: true, once: true })
    window.addEventListener('hashchange', onHashChange, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelled = true
      observer?.disconnect()
      cleanupListeners()
    }
  }, [ready, sectionRef])

  return ready
}
