import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, SplitText } from '../animations/gsapConfig.js'
import { useDeferredSectionMotion } from '../animations/useDeferredSectionMotion.js'

const RESPONSIBILITIES = [
  'Building responsive user interfaces.',
  'Developing reusable React components.',
  'Translating UI designs into functional frontend implementations.',
  'Integrating REST APIs.',
  'Maintaining consistent layouts across devices.',
  'Collaborating with team members on frontend development.',
]

const TECHNOLOGIES = [
  'React.js',
  'JavaScript',
  'HTML5 and CSS3',
  'SCSS',
  'Tailwind CSS',
  'Bootstrap',
  'Git and GitHub',
  'Figma',
  'REST API integration',
]

const PROJECT_EXPOSURE = [
  {
    name: 'WACPRO',
    summary: 'Internal ERP tracking tool.',
  },
  {
    name: 'K Chittilappilly Foundation',
    summary: 'Dashboard UI.',
  },
]

export default function Experience() {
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

          const eyebrowLine = section.querySelector('[data-exp-eyebrow-line]')
          const eyebrowText = section.querySelector('[data-exp-eyebrow-text]')
          const headingLines = section.querySelectorAll('[data-exp-line]')
          const marker = section.querySelector('[data-exp-marker]')
          const rails = section.querySelectorAll('[data-exp-rail]')
          const dividers = section.querySelectorAll('[data-exp-divider]')
          const staggerItems = section.querySelectorAll('[data-exp-stagger]')
          const techTags = section.querySelectorAll('[data-exp-tag]')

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

          const tl = gsap.timeline({
            defaults: { ease: 'expo.out' },
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
              refreshPriority: -1,
            },
          })

          if (eyebrowLine) {
            tl.from(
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
            tl.from(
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

          if (splitLineTargets.length) {
            tl.from(
              splitLineTargets,
              {
                yPercent: 112,
                duration: isDesktop ? 0.85 : 0.68,
                stagger: 0.08,
                clearProps: 'transform',
              },
              0.1,
            )
          } else if (headingLines.length) {
            tl.from(
              headingLines,
              {
                y: 16,
                opacity: 0,
                duration: 0.58,
                stagger: 0.06,
                clearProps: 'transform,opacity',
              },
              0.1,
            )
          }

          if (marker) {
            tl.from(
              marker,
              {
                scale: 0.4,
                opacity: 0,
                duration: 0.55,
                ease: 'back.out(1.6)',
                clearProps: 'transform,opacity',
              },
              0.2,
            )
          }

          if (rails.length) {
            tl.from(
              rails,
              {
                scaleY: 0,
                transformOrigin: 'top center',
                duration: isDesktop ? 0.95 : 0.7,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0.24,
            )
          }

          if (dividers.length) {
            tl.from(
              dividers,
              {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 0.7,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0.28,
            )
          }

          if (staggerItems.length) {
            tl.from(
              staggerItems,
              {
                y: isDesktop ? 16 : 10,
                opacity: 0,
                duration: isDesktop ? 0.65 : 0.5,
                stagger: isDesktop ? 0.045 : 0.035,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0.24,
            )
          }

          if (techTags.length) {
            tl.from(
              techTags,
              {
                y: 10,
                opacity: 0,
                duration: 0.45,
                stagger: isDesktop ? 0.03 : 0.02,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0.46,
            )
          }

          return () => {
            tl.scrollTrigger?.kill()
            tl.kill()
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
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative scroll-mt-20 border-t border-subtle bg-background py-14 sm:py-20 md:scroll-mt-24 md:py-28 lg:py-32"
    >
      <div className="container-main">
        {/* Section header strip */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:mb-10 md:mb-12">
          <div className="flex items-center gap-3">
            <span
              data-exp-eyebrow-line
              className="h-px w-6 shrink-0 bg-accent/80 sm:w-8"
              aria-hidden="true"
            />
            <span className="overflow-hidden">
              <span
                data-exp-eyebrow-text
                className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase sm:text-[11px]"
              >
                02 // EXPERIENCE
              </span>
            </span>
          </div>

          <span
            data-exp-stagger
            className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase sm:text-[11px]"
          >
            CAREER TIMELINE
          </span>
        </div>

        {/* Section display heading */}
        <h2
          id="experience-heading"
          className="mb-10 font-display text-[clamp(1.8rem,5.5vw,4.25rem)] leading-[0.96] font-bold tracking-[-0.03em] text-foreground uppercase sm:mb-12 md:mb-16"
        >
          <span data-exp-line className="block">
            PROFESSIONAL
          </span>
          <span data-exp-line className="block text-accent">
            EXPERIENCE.
          </span>
        </h2>

        {/* Editorial timeline composition */}
        <div className="relative pl-6 md:grid md:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] md:gap-12 md:pl-0 lg:gap-16">
          {/* Mobile vertical timeline rail */}
          <div
            data-exp-rail
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-subtle md:hidden"
          />

          {/* Left column: Date range, tenure & desktop vertical marker rail */}
          <div className="relative pb-8 md:pb-0">
            {/* Desktop vertical rail anchored on the right edge of the left column */}
            <div
              data-exp-rail
              aria-hidden="true"
              className="absolute top-2 right-0 bottom-0 hidden w-px bg-subtle md:block"
            />

            {/* Distinctive lime timeline marker */}
            <div
              data-exp-marker
              aria-hidden="true"
              className="absolute top-1.5 -left-6 flex size-4 items-center justify-center rounded-full border border-accent/45 bg-background md:top-2 md:-right-2 md:left-auto"
            >
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(182,255,72,0.9)]" />
            </div>

            <div className="md:pr-10">
              <div data-exp-stagger>
                <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                  TIMELINE
                </span>
                <p className="mt-2 font-display text-xl leading-tight font-bold tracking-[-0.02em] text-foreground sm:text-2xl lg:text-[1.75rem]">
                  June 2023 – April 2026
                </p>
              </div>

              <div
                data-exp-stagger
                className="mt-4 inline-flex items-center gap-2.5 border border-subtle px-3 py-1.5"
              >
                <span
                  aria-hidden="true"
                  className="inline-block size-1.5 rounded-full bg-accent"
                />
                <span className="text-[11px] font-medium tracking-[0.12em] text-foreground uppercase">
                  2 years 10 months
                </span>
              </div>
            </div>
          </div>

          {/* Right column: Role, responsibilities, project exposure & stack */}
          <div className="flex flex-col gap-8">
            {/* Company & designation */}
            <div data-exp-stagger>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl md:text-4xl">
                Webandcrafts
              </h3>
              <p className="mt-2 text-sm font-medium tracking-[0.02em] text-accent sm:text-base">
                Associate Software Engineer – UI Development
              </p>
            </div>

            {/* Responsibilities */}
            <div className="relative pt-6">
              <div
                data-exp-divider
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-subtle"
              />

              <span
                data-exp-stagger
                className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase"
              >
                CONTRIBUTIONS &amp; RESPONSIBILITIES
              </span>

              <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {RESPONSIBILITIES.map((item, index) => (
                  <li
                    key={item}
                    data-exp-stagger
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 font-display text-[11px] font-semibold tracking-[0.08em] text-accent"
                    >
                      0{index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project exposure */}
            <div className="relative pt-6">
              <div
                data-exp-divider
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-subtle"
              />

              <span
                data-exp-stagger
                className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase"
              >
                PROJECT EXPOSURE
              </span>

              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
                {PROJECT_EXPOSURE.map((project) => (
                  <div
                    key={project.name}
                    data-exp-stagger
                    className="border-l border-accent/60 pl-4"
                  >
                    <p className="font-display text-base font-semibold tracking-[-0.01em] text-foreground">
                      {project.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                      {project.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="relative pt-6">
              <div
                data-exp-divider
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-subtle"
              />

              <span
                data-exp-stagger
                className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase"
              >
                TECHNOLOGIES
              </span>

              <ul className="mt-4 flex flex-wrap gap-2">
                {TECHNOLOGIES.map((tech) => (
                  <li
                    key={tech}
                    data-exp-tag
                    className="border border-subtle bg-surface px-3 py-1.5 text-xs font-medium tracking-[0.02em] text-foreground/90 transition-colors duration-200 hover:border-accent/60 hover:text-accent"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
