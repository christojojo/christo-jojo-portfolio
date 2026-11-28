import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, SplitText } from '../animations/gsapConfig.js'
import { useDeferredSectionMotion } from '../animations/useDeferredSectionMotion.js'

const CAPABILITY_CATEGORIES = [
  {
    number: '01',
    title: 'FRONTEND ENGINEERING',
    subtitle: 'ARCHITECTURE & INTERACTIVITY',
    spanClass: 'md:col-span-7',
    columnsClass: 'sm:grid-cols-2',
    motif: 'reticle',
    items: ['React.js', 'JavaScript', 'Next.js', 'Vite'],
  },
  {
    number: '02',
    title: 'UI & STYLING',
    subtitle: 'SYSTEMS & RESPONSIVE CRAFT',
    spanClass: 'md:col-span-5',
    columnsClass: 'grid-cols-1',
    motif: 'grid',
    items: [
      'HTML5',
      'CSS3',
      'SCSS',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive UI development',
    ],
  },
  {
    number: '03',
    title: 'MOTION & INTERACTION',
    subtitle: 'CHOREOGRAPHY & TIMING',
    spanClass: 'md:col-span-5',
    columnsClass: 'grid-cols-1',
    motif: 'orbital',
    items: ['GSAP', 'Framer Motion'],
  },
  {
    number: '04',
    title: 'DEVELOPMENT WORKFLOW',
    subtitle: 'COLLABORATION & INTEGRATION',
    spanClass: 'md:col-span-7',
    columnsClass: 'sm:grid-cols-2',
    motif: 'crosshair',
    items: ['Git', 'GitHub', 'Figma', 'REST API integration'],
  },
]

function CategoryMotif({ type }) {
  if (type === 'reticle') {
    return (
      <div
        aria-hidden="true"
        className="relative flex size-10 items-center justify-center border border-subtle transition-colors duration-500 group-hover:border-accent/60"
      >
        <span className="size-1.5 rounded-full bg-accent/80 transition-transform duration-500 group-hover:scale-125" />
      </div>
    )
  }

  if (type === 'grid') {
    return (
      <div
        aria-hidden="true"
        className="grid size-10 grid-cols-2 gap-1 border border-subtle p-1.5 transition-colors duration-500 group-hover:border-accent/60"
      >
        <span className="bg-white/15 transition-colors duration-500 group-hover:bg-accent/70" />
        <span className="bg-white/10" />
        <span className="bg-white/10" />
        <span className="bg-white/15" />
      </div>
    )
  }

  if (type === 'orbital') {
    return (
      <div
        aria-hidden="true"
        className="relative flex size-10 items-center justify-center rounded-full border border-subtle transition-all duration-500 group-hover:rotate-45 group-hover:border-accent/60"
      >
        <span className="h-6 w-6 rounded-full border border-accent/40" />
        <span className="absolute top-1 right-1 size-1.5 rounded-full bg-accent" />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex size-10 items-center justify-center transition-transform duration-500 group-hover:rotate-90"
    >
      <span className="absolute h-px w-8 bg-white/20 transition-colors duration-500 group-hover:bg-accent/70" />
      <span className="absolute h-8 w-px bg-white/20 transition-colors duration-500 group-hover:bg-accent/70" />
      <span className="size-1.5 rounded-full bg-accent" />
    </div>
  )
}

export default function Capabilities() {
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

          const eyebrowLine = section.querySelector('[data-cap-eyebrow-line]')
          const eyebrowText = section.querySelector('[data-cap-eyebrow-text]')
          const eyebrowMeta = section.querySelector('[data-cap-eyebrow-meta]')
          const headingLines = section.querySelectorAll('[data-cap-line]')
          const introText = section.querySelector('[data-cap-intro]')
          const cards = section.querySelectorAll('[data-cap-card]')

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

          const headerTl = gsap.timeline({
            defaults: { ease: 'expo.out' },
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
              refreshPriority: -1,
            },
          })

          if (eyebrowLine) {
            headerTl.from(
              eyebrowLine,
              {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 0.6,
                clearProps: 'transform',
              },
              0,
            )
          }

          if (eyebrowText) {
            headerTl.from(
              eyebrowText,
              {
                yPercent: 110,
                opacity: 0,
                duration: 0.65,
                clearProps: 'transform,opacity',
              },
              0.06,
            )
          }

          if (eyebrowMeta) {
            headerTl.from(
              eyebrowMeta,
              {
                y: 10,
                opacity: 0,
                duration: 0.55,
                clearProps: 'transform,opacity',
              },
              0.08,
            )
          }

          if (splitLineTargets.length) {
            headerTl.from(
              splitLineTargets,
              {
                yPercent: 112,
                duration: isDesktop ? 0.85 : 0.68,
                stagger: 0.08,
                clearProps: 'transform',
              },
              0.12,
            )
          } else if (headingLines.length) {
            headerTl.from(
              headingLines,
              {
                y: 16,
                opacity: 0,
                duration: 0.58,
                stagger: 0.06,
                clearProps: 'transform,opacity',
              },
              0.12,
            )
          }

          if (introText) {
            headerTl.from(
              introText,
              {
                y: 16,
                opacity: 0,
                duration: 0.68,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0.24,
            )
          }

          const cardTimelines = []
          cards.forEach((card) => {
            const divider = card.querySelector('[data-cap-divider]')
            const headerEls = card.querySelectorAll('[data-cap-head]')
            const techItems = card.querySelectorAll('[data-cap-item]')

            const cardTl = gsap.timeline({
              defaults: { ease: 'expo.out' },
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                once: true,
                refreshPriority: -1,
              },
            })

            if (divider) {
              cardTl.from(
                divider,
                {
                  scaleX: 0,
                  transformOrigin: 'left center',
                  duration: 0.7,
                  ease: 'power3.out',
                  clearProps: 'transform',
                },
                0,
              )
            }

            if (headerEls.length) {
              cardTl.from(
                headerEls,
                {
                  y: isDesktop ? 16 : 10,
                  opacity: 0,
                  duration: isDesktop ? 0.65 : 0.5,
                  stagger: 0.06,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
                0.08,
              )
            }

            if (techItems.length) {
              cardTl.from(
                techItems,
                {
                  y: 12,
                  opacity: 0,
                  duration: 0.5,
                  stagger: isDesktop ? 0.045 : 0.03,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
                0.18,
              )
            }

            cardTimelines.push(cardTl)
          })

          return () => {
            headerTl.scrollTrigger?.kill()
            headerTl.kill()
            cardTimelines.forEach((cardTl) => {
              cardTl.scrollTrigger?.kill()
              cardTl.kill()
            })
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
      id="capabilities"
      ref={sectionRef}
      aria-labelledby="capabilities-heading"
      className="relative scroll-mt-20 border-t border-subtle bg-background py-14 sm:py-20 md:scroll-mt-24 md:py-28 lg:py-32"
    >
      <div className="container-main">
        {/* Section header strip */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:mb-10 md:mb-12">
          <div className="flex items-center gap-3">
            <span
              data-cap-eyebrow-line
              className="h-px w-6 shrink-0 bg-accent/80 sm:w-8"
              aria-hidden="true"
            />
            <span className="overflow-hidden">
              <span
                data-cap-eyebrow-text
                className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase sm:text-[11px]"
              >
                04 // CAPABILITIES
              </span>
            </span>
          </div>

          <span
            data-cap-eyebrow-meta
            className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase sm:text-[11px]"
          >
            TECHNICAL MATRIX
          </span>
        </div>

        {/* Asymmetric heading + supporting statement */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:mb-14 md:mb-16 md:grid-cols-12 md:items-end md:gap-10">
          <h2
            id="capabilities-heading"
            className="font-display text-[clamp(2.1rem,5vw,4.25rem)] leading-[0.96] font-bold tracking-[-0.03em] text-foreground uppercase md:col-span-8"
          >
            <span data-cap-line className="block">
              WHAT I BRING
            </span>
            <span data-cap-line className="block">
              TO THE <span className="text-accent">TABLE.</span>
            </span>
          </h2>

          <p
            data-cap-intro
            className="max-w-md text-sm leading-relaxed text-foreground/90 sm:text-base md:col-span-4"
          >
            Combining frontend engineering, thoughtful UI design and modern web
            technologies.
          </p>
        </div>

        {/* Asymmetric editorial capabilities matrix */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {CAPABILITY_CATEGORIES.map((category) => (
            <article
              key={category.number}
              data-cap-card
              className={`group relative flex flex-col justify-start border border-subtle bg-surface/55 p-5 transition-colors duration-500 hover:border-accent/40 sm:p-8 ${category.spanClass}`}
            >
              <div
                data-cap-divider
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-accent/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Category header with oversized numeral & distinctive motif */}
              <div className="mb-8 flex items-start justify-between gap-4">
                <div data-cap-head>
                  <span className="block font-display text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-bold tracking-[-0.04em] text-white/35 transition-colors duration-500 group-hover:text-accent/80">
                    {category.number}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-[0.04em] text-foreground uppercase sm:text-xl">
                    {category.title}
                  </h3>
                  <span className="mt-1 block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                    {category.subtitle}
                  </span>
                </div>

                <div data-cap-head className="shrink-0 pt-1">
                  <CategoryMotif type={category.motif} />
                </div>
              </div>

              {/* Interactive technical list */}
              <ul
                className={`grid gap-x-8 border-t border-subtle ${category.columnsClass}`}
              >
                {category.items.map((tech, idx) => (
                  <li
                    key={tech}
                    data-cap-item
                    className="group/tech flex items-center justify-between gap-3 border-b border-subtle py-3 text-sm font-medium text-foreground/90 transition-colors duration-200 hover:text-accent sm:text-[15px]"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-block h-px w-3 bg-white/25 transition-all duration-300 group-hover/tech:w-5 group-hover/tech:bg-accent"
                      />
                      <span>{tech}</span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="font-display text-[10px] tracking-[0.12em] text-muted/85 transition-colors duration-200 group-hover/tech:text-accent"
                    >
                      {category.number}.{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
