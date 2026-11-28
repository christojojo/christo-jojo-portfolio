import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Image as ImageIcon } from 'lucide-react'
import { gsap, ScrollTrigger, SplitText } from '../animations/gsapConfig.js'
import { useDeferredSectionMotion } from '../animations/useDeferredSectionMotion.js'
import portraitFallback from '../assets/christo-portrait.jpg'
import portrait480Webp from '../assets/christo-portrait-480.webp'
import portrait760Webp from '../assets/christo-portrait-760.webp'

const portraitSrc = portraitFallback

const FOCUS_AREAS = [
  'React.js and modern frontend development',
  'Responsive UI development',
  'Tailwind CSS, JavaScript and modern styling',
  'REST API integration',
]

export default function About() {
  const sectionRef = useRef(null)
  const sectionReady = useDeferredSectionMotion(sectionRef)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section || !sectionReady) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
          isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions
          if (reduceMotion) return

          const eyebrowLine = section.querySelector('[data-about-eyebrow-line]')
          const eyebrowText = section.querySelector('[data-about-eyebrow-text]')
          const portraitFrame = section.querySelector('[data-about-portrait]')
          const portraitMedia = section.querySelector('[data-about-portrait-media]')
          const headingLines = section.querySelectorAll('[data-about-line]')
          const staggerItems = section.querySelectorAll('[data-about-stagger]')
          const dividers = section.querySelectorAll('[data-about-divider]')

          const splitInstances = []
          if (isDesktop) {
            headingLines.forEach((lineEl) => {
              splitInstances.push(
                SplitText.create(lineEl, {
                  type: 'lines',
                  mask: 'lines',
                  aria: 'none',
                }),
              )
            })
          }

          const splitLineTargets = splitInstances.flatMap((s) => s.lines)

          const revealTl = gsap.timeline({
            defaults: { ease: 'expo.out' },
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
              refreshPriority: -1,
            },
          })

          if (eyebrowLine) {
            revealTl.from(
              eyebrowLine,
              {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 0.45,
                clearProps: 'transform',
              },
              0,
            )
          }

          if (eyebrowText) {
            revealTl.from(
              eyebrowText,
              {
                yPercent: 110,
                opacity: 0,
                duration: 0.5,
                clearProps: 'transform,opacity',
              },
              0.04,
            )
          }

          if (portraitFrame) {
            revealTl.from(
              portraitFrame,
              {
                clipPath: 'inset(10% 0% 0% 0%)',
                opacity: 0,
                duration: isDesktop ? 0.72 : 0.58,
                clearProps: 'clipPath,opacity',
              },
              0.05,
            )
          }

          if (portraitMedia) {
            revealTl.from(
              portraitMedia,
              {
                scale: 1.04,
                duration: isDesktop ? 0.78 : 0.62,
                clearProps: 'transform',
              },
              0.05,
            )
          }

          if (splitLineTargets.length) {
            revealTl.from(
              splitLineTargets,
              {
                yPercent: 112,
                duration: isDesktop ? 0.65 : 0.54,
                stagger: 0.055,
                clearProps: 'transform',
              },
              0.08,
            )
          } else if (headingLines.length) {
            revealTl.from(
              headingLines,
              {
                y: 16,
                opacity: 0,
                duration: 0.52,
                stagger: 0.06,
                clearProps: 'transform,opacity',
              },
              0.08,
            )
          }

          if (dividers.length) {
            revealTl.from(
              dividers,
              {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 0.55,
                stagger: 0.05,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0.16,
            )
          }

          if (staggerItems.length) {
            revealTl.from(
              staggerItems,
              {
                y: isDesktop ? 14 : 10,
                opacity: 0,
                duration: isDesktop ? 0.52 : 0.45,
                stagger: 0.035,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0.14,
            )
          }

          let parallaxTween = null
          if (isDesktop && portraitFrame) {
            parallaxTween = gsap.fromTo(
              portraitFrame,
              { y: 18 },
              {
                y: -18,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.8,
                  refreshPriority: -1,
                },
              },
            )
          }

          return () => {
            parallaxTween?.scrollTrigger?.kill()
            parallaxTween?.kill()
            revealTl.scrollTrigger?.kill()
            revealTl.kill()
            splitInstances.forEach((instance) => instance.revert())
          }
        },
      )

      return () => {
        mm.revert()
      }
    },
    { scope: sectionRef, dependencies: [sectionReady] },
  )

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 border-t border-subtle bg-background py-14 sm:py-20 md:scroll-mt-24 md:py-28 lg:py-32"
    >
      <div className="container-main">
        {/* Section header strip */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:mb-10 md:mb-14">
          <div className="flex items-center gap-3">
            <span
              data-about-eyebrow-line
              className="h-px w-6 shrink-0 bg-accent/80 sm:w-8"
              aria-hidden="true"
            />
            <span className="overflow-hidden">
              <span
                data-about-eyebrow-text
                className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase sm:text-[11px]"
              >
                01 // ABOUT ME
              </span>
            </span>
          </div>

          <span
            data-about-stagger
            className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase sm:text-[11px]"
          >
            CHRISTO K JOJO — UI DEVELOPMENT
          </span>
        </div>

        {/* Asymmetric editorial grid (~32–34% portrait / 66–68% content on desktop) */}
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] md:gap-10 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)] lg:gap-14 xl:gap-16">
          {/* Portrait composition */}
          <div className="w-full">
            <figure
              data-about-portrait
              className="relative mx-auto w-full max-w-[16.5rem] sm:max-w-[20rem] md:mx-0 md:max-w-none"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-subtle bg-surface">
                {/* Subtle architectural frame reticles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 z-10 h-3 w-3 border-t border-l border-white/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-3 w-3 border-t border-r border-white/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-3 w-3 border-b border-l border-white/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 h-3 w-3 border-r border-b border-white/25"
                />

                {portraitSrc ? (
                  <picture>
                    <source
                      type="image/webp"
                      srcSet={`${portrait480Webp} 480w, ${portrait760Webp} 760w`}
                      sizes="(max-width: 767px) 272px, 377px"
                    />
                    <img
                      data-about-portrait-media
                      src={portraitSrc}
                      width="864"
                      height="1212"
                      alt="Portrait of Christo K Jojo, Frontend Developer | UI Developer"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </picture>
                ) : (
                  <div
                    data-about-portrait-media
                    role="img"
                    aria-label="Portrait image placeholder for src/assets/christo-portrait.jpg"
                    className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
                  >
                    <span className="inline-flex size-12 items-center justify-center rounded-full border border-subtle text-muted">
                      <ImageIcon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <p className="font-display text-xs font-semibold tracking-[0.16em] text-foreground uppercase">
                        PORTRAIT PLACEHOLDER
                      </p>
                      <p className="text-xs text-muted">
                        Missing asset:{' '}
                        <code className="text-accent">
                          src/assets/christo-portrait.jpg
                        </code>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <figcaption
                data-about-stagger
                className="mt-3 flex items-center justify-between border-t border-subtle pt-3 text-[10px] font-medium tracking-[0.16em] text-muted uppercase sm:text-[11px]"
              >
                <span className="text-foreground">CHRISTO K JOJO</span>
                <span>KERALA, INDIA</span>
              </figcaption>
            </figure>
          </div>

          {/* Editorial typography & career narrative */}
          <div className="flex flex-col gap-7 md:gap-8 lg:gap-10">
            <div>
              <h2
                id="about-heading"
                className="font-display text-[clamp(1.65rem,5.2vw,4.15rem)] leading-[0.98] font-bold tracking-[-0.03em] text-foreground uppercase"
              >
                <span data-about-line className="block">
                  THOUGHTFUL
                </span>
                <span data-about-line className="block text-accent">
                  UI DEVELOPMENT
                </span>
                <span data-about-line className="block">
                  &amp; DESIGN.
                </span>
              </h2>

              <p
                data-about-stagger
                className="mt-4 text-xs font-medium tracking-[0.14em] text-muted uppercase sm:text-[13px]"
              >
                Christo K Jojo — Frontend Developer | UI Developer
              </p>
            </div>

            <p
              data-about-stagger
              className="max-w-2xl text-base leading-relaxed text-foreground/95 sm:text-lg md:text-[19px]"
            >
              I&apos;m a frontend developer with nearly three years of
              professional experience building responsive interfaces and modern
              digital experiences. I enjoy combining thoughtful UI development
              with creative visual design to build products that feel intuitive
              and engaging.
            </p>

            {/* Professional background & core focus */}
            <div className="relative pt-6">
              <div
                data-about-divider
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-subtle"
              />

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-10">
                <div data-about-stagger>
                  <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                    EXPERIENCE
                  </span>
                  <p className="mt-2.5 text-sm font-semibold text-foreground sm:text-base">
                    Associate Software Engineer – UI Development
                  </p>
                  <p className="mt-1 text-sm font-medium text-accent">
                    Webandcrafts
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    2 years and 10 months of professional experience.
                  </p>
                </div>

                <div data-about-stagger>
                  <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                    CORE CAPABILITIES
                  </span>
                  <ul className="mt-2.5 space-y-2 text-xs text-foreground/90 sm:text-sm">
                    {FOCUS_AREAS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 inline-block size-1 shrink-0 rounded-full bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* International availability */}
            <div className="relative pt-6">
              <div
                data-about-divider
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-subtle"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
                <div data-about-stagger>
                  <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                    LOCATION
                  </span>
                  <p className="mt-1.5 text-xs font-medium text-foreground sm:text-sm">
                    Based in Kerala, India.
                  </p>
                </div>

                <div data-about-stagger>
                  <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                    OPEN TO RELOCATION
                  </span>
                  <p className="mt-1.5 text-xs font-medium text-foreground sm:text-sm">
                    Dubai, UAE.
                  </p>
                </div>

                <div data-about-stagger>
                  <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                    AVAILABILITY
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/90 sm:text-sm">
                    Remote freelance projects and suitable international
                    opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
