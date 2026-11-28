import { Suspense, lazy, useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'

const HeroScene = lazy(() => import('../components/HeroScene.jsx'))

export default function Hero({ scrollProgressRef }) {
  const [mountScene, setMountScene] = useState(false)

  useEffect(() => {
    let cancelled = false
    let timerId = null
    let idleId = null
    const isCompact =
      typeof window !== 'undefined' && window.innerWidth < 768

    const mount = () => {
      if (!cancelled) setMountScene(true)
    }

    const rafId = window.requestAnimationFrame(() => {
      if (isCompact && typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(mount, { timeout: 350 })
      } else {
        timerId = window.setTimeout(mount, isCompact ? 220 : 60)
      }
    })

    window.addEventListener('touchstart', mount, { passive: true, once: true })
    window.addEventListener('pointerdown', mount, { passive: true, once: true })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId)
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId)
      }
      if (timerId !== null) window.clearTimeout(timerId)
      window.removeEventListener('touchstart', mount)
      window.removeEventListener('pointerdown', mount)
    }
  }, [])
  return (
    <section
      data-hero-section
      aria-label="Hero"
      className="relative isolate flex min-h-svh w-full flex-col justify-between gap-4 overflow-x-clip bg-background pt-[6.75rem] pb-6 sm:gap-6 sm:pt-28 sm:pb-8 md:gap-0 md:pt-36 md:pb-10"
    >
      {/* Subtle architectural ambient lighting (desktop/tablet edge glows kept clear of mobile margins) */}
      <div
        aria-hidden="true"
        data-hero-ambient
        className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden md:block"
      >
        <div
          className="absolute -top-32 right-[-10%] h-[42rem] w-[42rem] rounded-full opacity-35 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(182, 255, 72, 0.14) 0%, rgba(182, 255, 72, 0.03) 42%, transparent 72%)',
          }}
        />
        <div
          className="absolute bottom-[-15%] left-[-12%] h-[26rem] w-[26rem] rounded-full opacity-45 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 255, 255, 0.07) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Main asymmetric editorial composition */}
      <div className="container-main relative my-auto grid grid-cols-1 items-center gap-4 py-1 md:grid-cols-12 md:gap-8 md:py-6 lg:py-8">
        {/* Dominant display typography */}
        <div className="relative z-10 min-w-0 md:col-span-8 lg:col-span-8">
          <div
            data-hero-eyebrow
            className="mb-3.5 flex items-center gap-2 min-[375px]:gap-2.5 sm:gap-3 md:mb-7"
          >
            <span
              data-hero-eyebrow-line
              className="h-px w-5 shrink-0 bg-accent/80 min-[375px]:w-6 sm:w-8"
              aria-hidden="true"
            />
            <span className="min-w-0 overflow-hidden py-0.5">
              <span
                data-hero-eyebrow-text
                className="block text-[10px] leading-[1.35] font-medium tracking-[0.07em] text-muted uppercase min-[360px]:tracking-[0.1em] min-[390px]:tracking-[0.13em] sm:text-[11px] sm:tracking-[0.2em]"
              >
                FRONTEND DEVELOPER | UI DEVELOPER
              </span>
            </span>
          </div>

          <h1
            data-hero-headline
            className="font-display text-[clamp(2.05rem,8.8vw,3.75rem)] leading-[0.9] font-bold tracking-[-0.04em] text-foreground uppercase md:text-[clamp(3.25rem,6.4vw,7rem)]"
          >
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                CREATING
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                data-hero-line-accent
                className="block text-accent md:pl-[0.38em]"
              >
                DIGITAL
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                EXPERIENCES.
              </span>
            </span>
          </h1>
        </div>

        {/* Dedicated visual stage for interactive procedural 3D metallic sculpture */}
        <div
          aria-hidden="true"
          data-sculpture-stage="true"
          data-hero-stage
          className="relative z-0 mx-auto flex aspect-square w-full max-w-[12.75rem] items-center justify-center min-[360px]:max-w-[14.25rem] min-[390px]:max-w-[15rem] sm:max-w-[17rem] md:col-span-4 md:max-w-none lg:col-span-4"
        >
          {/* Architectural viewport corner reticles */}
          <span
            data-hero-reticle
            className="pointer-events-none absolute top-2 left-2 z-10 h-3 w-3 border-t border-l border-subtle"
          />
          <span
            data-hero-reticle
            className="pointer-events-none absolute top-2 right-2 z-10 h-3 w-3 border-t border-r border-subtle"
          />
          <span
            data-hero-reticle
            className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b border-l border-subtle"
          />
          <span
            data-hero-reticle
            className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-b border-r border-subtle"
          />

          <div
            data-hero-stage-entrance
            className="relative h-full w-full"
          >
            {mountScene ? (
              <Suspense
                fallback={
                  <div className="pointer-events-none flex h-full w-full items-center justify-center">
                    <div className="size-16 rounded-full border border-subtle bg-surface/60" />
                  </div>
                }
              >
                <HeroScene scrollProgressRef={scrollProgressRef} />
              </Suspense>
            ) : (
              <div className="pointer-events-none flex h-full w-full items-center justify-center">
                <div className="size-16 rounded-full border border-subtle bg-surface/60" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom editorial metadata & scroll cue */}
      <div data-hero-bottom className="container-main">
        <div className="relative grid grid-cols-1 gap-3.5 pt-4 sm:grid-cols-2 sm:gap-6 sm:pt-6 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-7">
          <div
            data-hero-divider
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-subtle"
          />

          <p
            data-hero-intro
            className="max-w-md text-sm leading-relaxed text-foreground/90 sm:col-span-2 md:text-[15px] lg:col-span-5"
          >
            I&apos;m Christo, a Creative Frontend Developer &amp; UI Engineer
            crafting modern digital experiences.
          </p>

          <div className="flex flex-col gap-3.5 sm:col-span-2 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-4 lg:col-span-4 lg:justify-start">
            <div data-hero-meta>
              <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                LOCATION
              </span>
              <span className="mt-1 block text-xs font-medium tracking-[0.02em] text-foreground sm:text-sm">
                Kerala, India.
              </span>
            </div>

            <div data-hero-meta>
              <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                EXPERIENCE
              </span>
              <span className="mt-1 block text-xs font-medium tracking-[0.02em] text-foreground sm:text-sm">
                Nearly 3 years of professional experience.
              </span>
            </div>
          </div>

          <div
            data-hero-scroll-wrap
            className="flex items-center pt-1 sm:col-span-2 sm:pt-0 lg:col-span-3 lg:justify-end"
          >
            <a
              href="#about"
              data-hero-scroll
              className="inline-flex min-h-[44px] items-center gap-3 py-1.5 text-[11px] font-medium tracking-[0.16em] text-muted uppercase transition-colors duration-200 hover:text-foreground"
            >
              <span>SCROLL TO EXPLORE</span>
              <span className="inline-flex size-7 items-center justify-center rounded-full border border-subtle text-accent">
                <ArrowDown
                  data-hero-scroll-arrow
                  className="size-3.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
