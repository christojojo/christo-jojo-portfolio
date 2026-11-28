import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, SplitText } from './gsapConfig.js'

export function useCinematicHeroMotion({ scopeRef, scrollProgressRef }) {
  useGSAP(
    () => {
      const root = scopeRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
          isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions

          if (reduceMotion) {
            if (scrollProgressRef) {
              scrollProgressRef.current = 0
            }
            return
          }

          const heroSection = root.querySelector('[data-hero-section]')
          const ambient = root.querySelector('[data-hero-ambient]')
          const navBrand = root.querySelector('[data-nav-brand]')
          const navStatus = root.querySelector('[data-nav-status]')
          const navLinks = root.querySelectorAll('[data-nav-link]')
          const navMenuBtn = root.querySelector('[data-nav-menu-btn]')
          const eyebrowWrap = root.querySelector('[data-hero-eyebrow]')
          const eyebrowLine = root.querySelector('[data-hero-eyebrow-line]')
          const eyebrowText = root.querySelector('[data-hero-eyebrow-text]')
          const headline = root.querySelector('[data-hero-headline]')
          const primaryLines = root.querySelectorAll('[data-hero-line]')
          const accentLine = root.querySelector('[data-hero-line-accent]')
          const stage = root.querySelector('[data-hero-stage]')
          const stageEntrance = root.querySelector('[data-hero-stage-entrance]')
          const reticles = root.querySelectorAll('[data-hero-reticle]')
          const divider = root.querySelector('[data-hero-divider]')
          const intro = root.querySelector('[data-hero-intro]')
          const metaItems = root.querySelectorAll('[data-hero-meta]')
          const scrollWrap = root.querySelector('[data-hero-scroll-wrap]')
          const scrollCue = root.querySelector('[data-hero-scroll]')
          const scrollArrow = root.querySelector('[data-hero-scroll-arrow]')
          const bottomBar = root.querySelector('[data-hero-bottom]')

          const splitInstances = []

          const line1Split =
            isDesktop && primaryLines[0]
              ? SplitText.create(primaryLines[0], {
                  type: 'lines,chars',
                  mask: 'lines',
                  aria: 'none',
                })
              : null
          const accentSplit =
            isDesktop && accentLine
              ? SplitText.create(accentLine, {
                  type: 'lines,chars',
                  mask: 'lines',
                  aria: 'none',
                })
              : null
          const line3Split =
            isDesktop && primaryLines[1]
              ? SplitText.create(primaryLines[1], {
                  type: 'lines,chars',
                  mask: 'lines',
                  aria: 'none',
                })
              : null

          if (line1Split) splitInstances.push(line1Split)
          if (accentSplit) splitInstances.push(accentSplit)
          if (line3Split) splitInstances.push(line3Split)

          // ScrollTrigger hero exit initialized before entrance .from() style writes to avoid forced reflow
          let scrollTl = null
          if (heroSection) {
            scrollTl = gsap.timeline({
              scrollTrigger: {
                trigger: heroSection,
                start: 'top top',
                end: isDesktop ? '+=55%' : 'bottom top',
                pin: isDesktop,
                anticipatePin: isDesktop ? 1 : 0,
                scrub: isDesktop ? 0.85 : 0.45,
                invalidateOnRefresh: isDesktop,
                onUpdate: (self) => {
                  if (scrollProgressRef) {
                    scrollProgressRef.current = self.progress
                  }
                },
              },
            })

            if (headline) {
              scrollTl.to(
                headline,
                {
                  scale: isDesktop ? 0.92 : 0.96,
                  y: isDesktop ? -44 : -20,
                  opacity: isDesktop ? 0.14 : 0.4,
                  transformOrigin: 'left center',
                  ease: 'none',
                  immediateRender: false,
                },
                0,
              )
            }

            if (eyebrowWrap) {
              scrollTl.to(
                eyebrowWrap,
                {
                  y: isDesktop ? -24 : -12,
                  opacity: 0,
                  ease: 'none',
                  immediateRender: false,
                },
                0,
              )
            }

            if (stage) {
              scrollTl.to(
                stage,
                {
                  y: isDesktop ? -28 : -14,
                  opacity: isDesktop ? 0.25 : 0.55,
                  ease: 'none',
                  immediateRender: false,
                },
                0,
              )
            }

            if (bottomBar) {
              scrollTl.to(
                bottomBar,
                {
                  y: isDesktop ? -22 : -10,
                  opacity: isDesktop ? 0 : 0.35,
                  ease: 'none',
                  immediateRender: false,
                },
                0,
              )
            }

            if (scrollWrap) {
              scrollTl.to(
                scrollWrap,
                {
                  opacity: 0,
                  y: -10,
                  ease: 'none',
                  immediateRender: false,
                },
                0,
              )
            }
          }

          // Coordinated entrance timeline
          const tl = gsap.timeline({
            defaults: { ease: 'expo.out' },
          })

          // 1. Background and navigation reveal
          if (ambient && isDesktop) {
            tl.from(
              ambient,
              {
                opacity: 0,
                scale: 0.94,
                duration: 1.1,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
              0,
            )
          }

          const navElements = [
            navBrand,
            navStatus,
            ...(isDesktop ? Array.from(navLinks) : [navMenuBtn]),
          ].filter(Boolean)

          if (navElements.length) {
            tl.from(
              navElements,
              {
                y: -14,
                opacity: 0,
                duration: isDesktop ? 0.72 : 0.55,
                stagger: isDesktop ? 0.045 : 0.05,
                clearProps: 'transform,opacity',
              },
              0.04,
            )
          }

          // 2. Professional designation appears
          if (eyebrowLine) {
            tl.from(
              eyebrowLine,
              {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 0.6,
                clearProps: 'transform',
              },
              0.14,
            )
          }

          if (eyebrowText) {
            tl.from(
              eyebrowText,
              {
                yPercent: 110,
                opacity: 0,
                duration: 0.65,
                clearProps: 'transform,opacity',
              },
              0.18,
            )
          }

          // 3. Main headline masked line/character reveal
          const line1Targets = isDesktop
            ? line1Split?.chars
            : primaryLines[0]
              ? [primaryLines[0]]
              : []
          const accentTargets = isDesktop
            ? accentSplit?.chars
            : accentLine
              ? [accentLine]
              : []
          const line3Targets = isDesktop
            ? line3Split?.chars
            : primaryLines[1]
              ? [primaryLines[1]]
              : []

          if (line1Targets?.length) {
            tl.from(
              line1Targets,
              {
                yPercent: 115,
                duration: isDesktop ? 0.68 : 0.54,
                stagger: isDesktop ? 0.018 : 0,
                clearProps: 'transform',
              },
              0.08,
            )
          }

          // 4. Highlighted DIGITAL text enters with subtle stagger
          if (accentTargets?.length) {
            tl.from(
              accentTargets,
              {
                yPercent: 120,
                opacity: isDesktop ? 0.12 : 1,
                duration: isDesktop ? 0.72 : 0.56,
                stagger: isDesktop ? 0.025 : 0,
                clearProps: 'transform,opacity',
              },
              0.15,
            )
          }

          if (line3Targets?.length) {
            tl.from(
              line3Targets,
              {
                yPercent: 115,
                duration: isDesktop ? 0.68 : 0.56,
                stagger: isDesktop ? 0.014 : 0,
                clearProps: 'transform',
              },
              0.21,
            )
          }

          // 5. 3D sculpture stage entrance (targets inner wrapper so ScrollTrigger never locks stage at opacity 0)
          if (stageEntrance) {
            tl.from(
              stageEntrance,
              {
                scale: isDesktop ? 0.92 : 0.95,
                opacity: 0,
                duration: isDesktop ? 0.76 : 0.6,
                clearProps: 'transform,opacity',
              },
              0.14,
            )
          }

          if (reticles.length && isDesktop) {
            tl.from(
              reticles,
              {
                opacity: 0,
                scale: 0.6,
                duration: 0.5,
                stagger: 0.04,
                clearProps: 'transform,opacity',
              },
              0.52,
            )
          }

          // 6. Introduction and location details reveal
          if (divider) {
            tl.from(
              divider,
              {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 0.58,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0.2,
            )
          }

          const bottomReveals = [intro, ...Array.from(metaItems)].filter(Boolean)
          if (bottomReveals.length) {
            tl.from(
              bottomReveals,
              {
                y: isDesktop ? 14 : 10,
                opacity: 0,
                duration: isDesktop ? 0.5 : 0.42,
                stagger: 0.05,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0.24,
            )
          }

          // 7. Scroll indicator becomes active
          if (scrollCue) {
            tl.from(
              scrollCue,
              {
                y: 10,
                opacity: 0,
                duration: 0.48,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0.38,
            )
          }

          let scrollCueLoop = null
          if (scrollArrow && isDesktop) {
            scrollCueLoop = gsap.to(scrollArrow, {
              y: 3,
              duration: 1.45,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: 1.35,
            })
          }

          let disposed = false
          if (isDesktop) {
            document.fonts?.ready?.then(() => {
              if (!disposed && window.scrollY <= 4) {
                ScrollTrigger.refresh()
              }
            })
          }

          return () => {
            disposed = true
            scrollCueLoop?.kill()
            scrollTl?.scrollTrigger?.kill()
            scrollTl?.kill()
            tl.kill()
            splitInstances.forEach((instance) => instance.revert())
            if (scrollProgressRef) {
              scrollProgressRef.current = 0
            }
            ScrollTrigger.refresh()
          }
        },
      )

      return () => {
        mm.revert()
      }
    },
    { scope: scopeRef },
  )
}
