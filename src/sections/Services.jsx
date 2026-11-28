import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, SplitText } from '../animations/gsapConfig.js'
import { useDeferredSectionMotion } from '../animations/useDeferredSectionMotion.js'

const SERVICES = [
  {
    number: '01',
    title: 'FRONTEND & UI DEVELOPMENT',
    tag: 'REACT.JS // RESPONSIVE UI // TAILWIND CSS',
    description:
      'Building responsive, accessible and reusable user interfaces using React.js, JavaScript, HTML5, CSS3 and Tailwind CSS. Focused on clean frontend architecture and thoughtful user experiences.',
    spanClass: 'lg:col-span-15',
    wideLayout: true,
    visual: 'components',
  },
  {
    number: '02',
    title: 'WEBSITE & WEB APPLICATION DEVELOPMENT',
    tag: 'MODERN WEBSITES // REACT.JS // NEXT.JS',
    description:
      'Developing modern, responsive websites and interactive web applications using React.js and Next.js, with attention to performance, usability and visual quality.',
    spanClass: 'lg:col-span-9',
    wideLayout: false,
    visual: 'frames',
  },
  {
    number: '03',
    title: 'DASHBOARD & ADMIN PANEL DEVELOPMENT',
    tag: 'ERP // CRM // BUSINESS DASHBOARDS',
    description:
      'Creating structured business dashboards, ERP interfaces, CRM interfaces and administrative panels with intuitive layouts and responsive user experiences.',
    spanClass: 'lg:col-span-9',
    wideLayout: false,
    visual: 'precision',
  },
  {
    number: '04',
    title: 'FULL-STACK WEB APPLICATION DEVELOPMENT',
    tag: 'PERSONAL PROJECT EXPERIENCE // FRONTEND // BACKEND EXPLORATION',
    description:
      'Exploring end-to-end web application development through personal projects, combining frontend implementation with backend integration while continuing to develop practical backend skills.',
    spanClass: 'lg:col-span-15',
    wideLayout: true,
    visual: 'refinement',
  },
]

function ServiceGeometricVisual({ type }) {
  if (type === 'components') {
    return (
      <div
        aria-hidden="true"
        className="relative flex size-20 shrink-0 items-center justify-center"
      >
        <div className="absolute inset-2 border border-white/15 transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:translate-y-1" />
        <div className="absolute inset-4 border border-accent/40 bg-background/60 transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
        <span className="relative size-2 rounded-full bg-accent shadow-[0_0_12px_rgba(182,255,72,0.8)]" />
      </div>
    )
  }

  if (type === 'frames') {
    return (
      <div
        aria-hidden="true"
        className="relative flex size-20 shrink-0 items-center justify-center"
      >
        <div className="h-12 w-16 border border-white/15 transition-colors duration-500 group-hover:border-white/30" />
        <div className="absolute right-1.5 bottom-2 h-9 w-6 border border-accent/45 bg-surface transition-transform duration-500 ease-out group-hover:-translate-y-1" />
        <span className="absolute top-3 left-3 size-1.5 rounded-full bg-accent" />
      </div>
    )
  }

  if (type === 'precision') {
    return (
      <div
        aria-hidden="true"
        className="relative flex size-20 shrink-0 items-center justify-center border border-white/10"
      >
        <span className="absolute inset-x-0 top-1/3 h-px bg-white/15 transition-colors duration-500 group-hover:bg-accent/50" />
        <span className="absolute inset-y-0 left-2/3 w-px bg-white/15 transition-colors duration-500 group-hover:bg-accent/50" />
        <span
          className="absolute size-2.5 border border-accent bg-background transition-transform duration-500 ease-out group-hover:scale-125"
          style={{ top: 'calc(33.333% - 5px)', left: 'calc(66.666% - 5px)' }}
        />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex size-20 shrink-0 items-center justify-center"
    >
      <div className="size-16 rounded-full border border-white/15 transition-transform duration-700 ease-out group-hover:rotate-45" />
      <div
        className="absolute size-11 rounded-full border border-accent/45 transition-transform duration-700 ease-out group-hover:-rotate-45"
        style={{ borderStyle: 'dashed' }}
      />
      <span className="absolute size-2 rounded-full bg-accent shadow-[0_0_12px_rgba(182,255,72,0.85)]" />
    </div>
  )
}

export default function Services() {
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

          const eyebrowLine = section.querySelector('[data-srv-eyebrow-line]')
          const eyebrowText = section.querySelector('[data-srv-eyebrow-text]')
          const eyebrowMeta = section.querySelector('[data-srv-eyebrow-meta]')
          const headingLines = section.querySelectorAll('[data-srv-line]')
          const introText = section.querySelector('[data-srv-intro]')
          const cards = section.querySelectorAll('[data-srv-card]')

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
            const visual = card.querySelector('[data-srv-visual]')
            const items = card.querySelectorAll('[data-srv-stagger]')

            const cardTl = gsap.timeline({
              defaults: { ease: 'expo.out' },
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                once: true,
                refreshPriority: -1,
              },
            })

            if (visual) {
              cardTl.from(
                visual,
                {
                  scale: 0.88,
                  opacity: 0,
                  duration: isDesktop ? 0.7 : 0.55,
                  clearProps: 'transform,opacity',
                },
                0.06,
              )
            }

            if (items.length) {
              cardTl.from(
                items,
                {
                  y: isDesktop ? 16 : 10,
                  opacity: 0,
                  duration: isDesktop ? 0.65 : 0.5,
                  stagger: 0.055,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
                0.1,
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
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative scroll-mt-20 border-t border-subtle bg-background py-14 sm:py-20 md:scroll-mt-24 md:py-28 lg:py-32"
    >
      <div className="container-main">
        {/* Section header strip */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:mb-10 md:mb-12">
          <div className="flex items-center gap-3">
            <span
              data-srv-eyebrow-line
              className="h-px w-6 shrink-0 bg-accent/80 sm:w-8"
              aria-hidden="true"
            />
            <span className="overflow-hidden">
              <span
                data-srv-eyebrow-text
                className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase sm:text-[11px]"
              >
                05 // SERVICES
              </span>
            </span>
          </div>

          <span
            data-srv-eyebrow-meta
            className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase sm:text-[11px]"
          >
            HOW WE CAN WORK TOGETHER
          </span>
        </div>

        {/* Asymmetric heading + supporting copy */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:mb-14 md:mb-16 md:grid-cols-12 md:items-end md:gap-10">
          <h2
            id="services-heading"
            className="font-display text-[clamp(2.1rem,5vw,4.25rem)] leading-[0.96] font-bold tracking-[-0.03em] text-foreground uppercase md:col-span-8"
          >
            <span data-srv-line className="block">
              WHAT I CAN
            </span>
            <span data-srv-line className="block">
              BUILD FOR <span className="text-accent">YOU.</span>
            </span>
          </h2>

          <p
            data-srv-intro
            className="max-w-md text-sm leading-relaxed text-foreground/90 sm:text-base md:col-span-4"
          >
            Turning ideas and designs into responsive, functional and engaging
            digital experiences.
          </p>
        </div>

        {/* Asymmetric service grid: 1 col mobile, 2 cols tablet, 7.5/4.5 & 4.5/7.5 desktop */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-24">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              data-srv-card
              className={`group relative flex flex-col justify-between overflow-hidden border border-subtle bg-surface/50 p-5 transition-colors duration-500 hover:border-accent/45 sm:p-8 ${service.spanClass}`}
            >
              {/* Hover lime top hairline */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-accent/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div
                className={`flex h-full flex-col justify-between gap-8 ${service.wideLayout
                  ? 'lg:grid lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10'
                  : ''
                  }`}
              >
                {/* Oversized service numeral + distinctive CSS geometric visual */}
                <div
                  className={`flex items-start justify-between gap-6 ${service.wideLayout
                    ? 'lg:h-full lg:flex-col lg:justify-between'
                    : ''
                    }`}
                >
                  <span
                    data-srv-stagger
                    className="font-display text-[clamp(2.75rem,4.5vw,4rem)] leading-none font-bold tracking-[-0.04em] text-white/35 transition-colors duration-500 group-hover:text-accent/85"
                  >
                    {service.number}
                  </span>

                  <div data-srv-visual>
                    <ServiceGeometricVisual type={service.visual} />
                  </div>
                </div>

                {/* Service title, scope label & description */}
                <div className="flex flex-col justify-end">
                  <span
                    data-srv-stagger
                    className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase"
                  >
                    {service.tag}
                  </span>

                  <h3
                    data-srv-stagger
                    className="mt-2.5 font-display text-xl font-bold tracking-[0.02em] text-foreground uppercase transition-colors duration-300 group-hover:text-accent sm:text-2xl"
                  >
                    {service.title}
                  </h3>

                  <p
                    data-srv-stagger
                    className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/85 sm:text-base"
                  >
                    {service.description}
                  </p>

                  <div
                    data-srv-stagger
                    aria-hidden="true"
                    className="mt-6 h-px w-8 bg-white/20 transition-all duration-500 ease-out group-hover:w-16 group-hover:bg-accent"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
