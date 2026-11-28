import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, Lock } from 'lucide-react'
import { gsap, ScrollTrigger, SplitText } from '../animations/gsapConfig.js'
import { useDeferredSectionMotion } from '../animations/useDeferredSectionMotion.js'

const PROJECTS = [
  {
    id: 'wacpro',
    index: '01',
    title: 'WACPRO',
    category: 'Professional Experience · ERP / Dashboard',
    client: 'Webandcrafts',
    technologies: ['Professional project exposure'],
    description:
      'An internal ERP and workflow-tracking application designed to help teams manage operational activities, monitor task progress and organise business workflows through a centralised interface. Contributed to frontend UI development, creating structured and responsive interfaces for internal users.',
    isPrivate: true,
    liveUrl: null,
    variant: 'erp',
  },
  {
    id: 'kcf-dashboard',
    index: '02',
    title: 'KCF Dashboard',
    category: 'Client Project / Web Application',
    client: 'K Chittilappilly Foundation',
    technologies: ['React.js', 'Tailwind CSS'],
    description:
      'A responsive dashboard interface designed and developed for the foundation.',
    isPrivate: false,
    liveUrl: 'https://portal.kcfoundation.in/',
    variant: 'dashboard',
  },
  {
    id: 'careeros',
    index: '03',
    title: 'CareerOS',
    category: 'Personal Project · Government Job & Exam Tracker',
    client: null,
    status: 'In Progress',
    technologies: [],
    plannedScope: [
      'Government job & recruitment notifications',
      'Application deadline tracking',
      'Submitted application tracking',
      'Examination dates & updates',
    ],
    description:
      'A personal government job tracking platform designed to centralise recruitment notifications, monitor application deadlines, organise submitted applications and track examination updates.',
    isPrivate: false,
    liveUrl: 'https://career-os-kappa-flax.vercel.app/',
    variant: 'tracker',
  },
  {
    id: 'baptism-invitation',
    index: '04',
    title: 'Baptism Invitation',
    category: 'Personal Project / Digital Invitation',
    client: null,
    technologies: ['Next.js', 'Tailwind CSS'],
    description:
      'A personalised digital baptism invitation website built as a personal project.',
    isPrivate: false,
    liveUrl: 'https://baptism-invitation-teal.vercel.app/',
    variant: 'editorial',
  },
]

function ProjectArtboard({ project }) {
  return (
    <div
      data-project-media
      className="relative aspect-[16/10] w-full overflow-hidden border border-subtle bg-surface transition-colors duration-500 group-hover:border-accent/40"
    >
      {/* Architectural corner reticles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 z-20 h-3 w-3 border-t border-l border-white/25 transition-colors duration-500 group-hover:border-accent/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 z-20 h-3 w-3 border-t border-r border-white/25 transition-colors duration-500 group-hover:border-accent/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b border-l border-white/25 transition-colors duration-500 group-hover:border-accent/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 z-20 h-3 w-3 border-r border-b border-white/25 transition-colors duration-500 group-hover:border-accent/80"
      />

      {/* Interactive hover surface */}
      <div
        data-project-inner
        className="relative flex h-full w-full items-center justify-center overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      >
        {/* Subtle structural backdrop grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Ambient radial lighting */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-75 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              project.variant === 'erp'
                ? 'radial-gradient(circle at 72% 32%, rgba(182, 255, 72, 0.13), rgba(255, 255, 255, 0.03) 40%, transparent 72%)'
                : project.variant === 'dashboard'
                  ? 'radial-gradient(circle at 30% 65%, rgba(182, 255, 72, 0.15), rgba(255, 255, 255, 0.04) 42%, transparent 72%)'
                  : project.variant === 'tracker'
                    ? 'radial-gradient(circle at 68% 36%, rgba(182, 255, 72, 0.14), rgba(255, 255, 255, 0.03) 42%, transparent 72%)'
                    : 'radial-gradient(circle at 50% 42%, rgba(182, 255, 72, 0.14), rgba(255, 255, 255, 0.04) 44%, transparent 72%)',
          }}
        />

        {/* Variant-specific abstract composition (non-screenshot architectural visual) */}
        {project.variant === 'erp' && (
          <div
            aria-hidden="true"
            className="relative flex h-[62%] w-[72%] items-center justify-center border border-white/10 bg-background/55"
          >
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/10" />
            <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10" />
            <div className="h-[58%] w-[58%] border border-accent/30 transition-transform duration-700 ease-out group-hover:scale-105" />
            <div className="absolute size-2.5 rounded-full bg-accent shadow-[0_0_16px_rgba(182,255,72,0.85)]" />
          </div>
        )}

        {project.variant === 'dashboard' && (
          <div
            aria-hidden="true"
            className="relative flex h-[62%] w-[72%] items-center justify-center"
          >
            <div className="absolute inset-0 border border-white/10 bg-background/50" />
            <div
              className="absolute h-[76%] w-[46%] border border-white/15 bg-elevated/70 transition-transform duration-700 ease-out group-hover:-translate-x-2"
              style={{ left: '8%' }}
            />
            <div
              className="absolute h-[56%] w-[40%] border border-accent/35 bg-background/80 transition-transform duration-700 ease-out group-hover:translate-x-2"
              style={{ right: '8%' }}
            >
              <span className="absolute top-3 right-3 size-2 rounded-full bg-accent shadow-[0_0_14px_rgba(182,255,72,0.85)]" />
            </div>
          </div>
        )}

        {project.variant === 'editorial' && (
          <div
            aria-hidden="true"
            className="relative flex h-[68%] w-[68%] items-center justify-center"
          >
            <div className="aspect-square h-full rounded-full border border-white/15 transition-transform duration-700 ease-out group-hover:scale-105" />
            <div
              className="absolute aspect-square h-[76%] rounded-full border border-accent/35 transition-transform duration-700 ease-out group-hover:rotate-12"
              style={{ transform: 'rotate(-18deg) scaleY(0.62)' }}
            />
            <div className="absolute size-2 rounded-full bg-accent shadow-[0_0_14px_rgba(182,255,72,0.85)]" />
          </div>
        )}

        {project.variant === 'tracker' && (
          <div
            aria-hidden="true"
            className="relative flex h-[62%] w-[72%] flex-col justify-between border border-white/10 bg-background/55 p-5 sm:p-6"
          >
            <div className="relative flex items-center">
              <div className="h-px w-full bg-white/10" />
              <span className="absolute left-[22%] size-2 rounded-full border border-white/40 bg-background" />
            </div>
            <div className="relative flex items-center">
              <div className="h-px w-full bg-accent/25" />
              <span className="absolute left-[56%] size-2.5 rounded-full bg-accent shadow-[0_0_14px_rgba(182,255,72,0.85)] transition-transform duration-700 ease-out group-hover:translate-x-2" />
            </div>
            <div className="relative flex items-center">
              <div className="h-px w-full bg-white/10" />
              <span className="absolute left-[38%] size-2 rounded-full border border-accent/45 bg-background transition-transform duration-700 ease-out group-hover:translate-x-1" />
            </div>
            <div className="pointer-events-none absolute inset-y-4 right-[18%] w-px border-r border-dashed border-accent/30" />
          </div>
        )}

        {/* Oversized editorial index watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-5 bottom-3 font-display text-[clamp(3.25rem,7vw,5.5rem)] leading-none font-bold tracking-[-0.04em] text-white/[0.06] select-none transition-colors duration-500 group-hover:text-accent/15"
        >
          {project.index}
        </span>
      </div>

      {/* Subtle bottom-left status strip inside frame */}
      <div className="pointer-events-none absolute bottom-3 left-5 z-20 flex items-center gap-2 text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
        <span
          aria-hidden="true"
          className="inline-block size-1.5 rounded-full bg-accent"
        />
        <span>
          {project.isPrivate
            ? 'PRIVATE // INTERNAL SYSTEM'
            : project.status === 'In Progress'
              ? 'IN PROGRESS // PERSONAL BUILD'
              : 'LIVE // PUBLIC RELEASE'}
        </span>
      </div>
    </div>
  )
}

export default function Projects() {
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

          const eyebrowLine = section.querySelector('[data-proj-eyebrow-line]')
          const eyebrowText = section.querySelector('[data-proj-eyebrow-text]')
          const eyebrowMeta = section.querySelector('[data-proj-eyebrow-meta]')
          const headingLines = section.querySelectorAll('[data-proj-line]')
          const projectRows = section.querySelectorAll('[data-project-row]')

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

          const rowTimelines = []
          projectRows.forEach((row) => {
            const divider = row.querySelector('[data-project-divider]')
            const media = row.querySelector('[data-project-media]')
            const inner = row.querySelector('[data-project-inner]')
            const items = row.querySelectorAll('[data-project-stagger]')

            const rowTl = gsap.timeline({
              defaults: { ease: 'expo.out' },
              scrollTrigger: {
                trigger: row,
                start: 'top 90%',
                once: true,
                refreshPriority: -1,
              },
            })

            if (divider) {
              rowTl.from(
                divider,
                {
                  scaleX: 0,
                  transformOrigin: 'left center',
                  duration: 0.75,
                  ease: 'power3.out',
                  clearProps: 'transform',
                },
                0,
              )
            }

            if (media) {
              rowTl.from(
                media,
                {
                  clipPath: 'inset(8% 0% 0% 0%)',
                  opacity: 0,
                  duration: isDesktop ? 0.9 : 0.7,
                  clearProps: 'clipPath,opacity',
                },
                0.08,
              )
            }

            if (inner && isDesktop) {
              rowTl.from(
                inner,
                {
                  scale: 1.05,
                  duration: 1.0,
                  clearProps: 'transform',
                },
                0.08,
              )
            }

            if (items.length) {
              rowTl.from(
                items,
                {
                  y: isDesktop ? 16 : 10,
                  opacity: 0,
                  duration: isDesktop ? 0.65 : 0.52,
                  stagger: 0.055,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
                0.16,
              )
            }

            rowTimelines.push(rowTl)
          })

          return () => {
            headerTl.scrollTrigger?.kill()
            headerTl.kill()
            rowTimelines.forEach((rowTl) => {
              rowTl.scrollTrigger?.kill()
              rowTl.kill()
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
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 border-t border-subtle bg-background py-14 sm:py-20 md:scroll-mt-24 md:py-28 lg:py-32"
    >
      <div className="container-main">
        {/* Section header strip */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:mb-10 md:mb-12">
          <div className="flex items-center gap-3">
            <span
              data-proj-eyebrow-line
              className="h-px w-6 shrink-0 bg-accent/80 sm:w-8"
              aria-hidden="true"
            />
            <span className="overflow-hidden">
              <span
                data-proj-eyebrow-text
                className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase sm:text-[11px]"
              >
                03 // SELECTED WORK
              </span>
            </span>
          </div>

          <span
            data-proj-eyebrow-meta
            className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase sm:text-[11px]"
          >
            CURATED PROJECTS
          </span>
        </div>

        {/* Section display heading */}
        <h2
          id="projects-heading"
          className="mb-10 font-display text-[clamp(2.1rem,5vw,4.25rem)] leading-[0.96] font-bold tracking-[-0.03em] text-foreground uppercase sm:mb-14 md:mb-16"
        >
          <span data-proj-line className="block">
            SELECTED
          </span>
          <span data-proj-line className="block text-accent">
            PROJECTS.
          </span>
        </h2>

        {/* Asymmetric project showcases */}
        <div className="flex flex-col gap-12 sm:gap-16 md:gap-20">
          {PROJECTS.map((project, idx) => {
            const reverseDesktop = idx % 2 === 1

            return (
              <article
                key={project.id}
                data-project-row
                className="group relative pt-8 sm:pt-10 md:pt-12"
              >
                <div
                  data-project-divider
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-subtle"
                />

                <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-10 lg:gap-14">
                  {/* Large preview artboard */}
                  <div
                    className={`md:col-span-7 ${
                      reverseDesktop ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={
                          project.status === 'In Progress'
                            ? `View ${project.title} live preview`
                            : `Visit ${project.title} live website`
                        }
                        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      >
                        <ProjectArtboard project={project} />
                      </a>
                    ) : (
                      <ProjectArtboard project={project} />
                    )}
                  </div>

                  {/* Editorial project metadata & narrative */}
                  <div
                    className={`flex flex-col gap-5 md:col-span-5 ${
                      reverseDesktop ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <div
                      data-project-stagger
                      className="flex flex-wrap items-center gap-3 text-[10px] font-medium tracking-[0.16em] text-muted uppercase sm:text-[11px]"
                    >
                      <span className="font-display text-accent">
                        {project.index}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{project.category}</span>
                    </div>

                    <div data-project-stagger>
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl lg:text-4xl">
                        {project.title}
                      </h3>
                      {project.client && (
                        <p className="mt-1.5 text-xs font-medium tracking-[0.06em] text-accent uppercase sm:text-sm">
                          {project.client}
                        </p>
                      )}
                    </div>

                    <p
                      data-project-stagger
                      className="text-sm leading-relaxed text-foreground/90 sm:text-base"
                    >
                      {project.description}
                    </p>

                    {project.technologies?.length > 0 && (
                      <ul
                        data-project-stagger
                        className="flex flex-wrap gap-2"
                      >
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="border border-subtle bg-surface px-3 py-1 text-[11px] font-medium tracking-[0.04em] text-foreground/90"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}

                    {project.plannedScope?.length > 0 && (
                      <div data-project-stagger className="space-y-2.5">
                        <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                          PLANNED SCOPE // IN DEVELOPMENT
                        </span>
                        <ul className="flex flex-wrap gap-2">
                          {project.plannedScope.map((item) => (
                            <li
                              key={item}
                              className="border border-subtle bg-surface px-3 py-1 text-[11px] font-medium tracking-[0.03em] text-foreground/85"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div
                      data-project-stagger
                      className="flex flex-wrap items-center gap-3 pt-1"
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex min-h-[44px] items-center gap-3 border border-subtle px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-foreground uppercase transition-colors duration-200 hover:border-accent hover:text-accent"
                        >
                          <span>
                            {project.status === 'In Progress'
                              ? 'VIEW LIVE PREVIEW'
                              : 'VISIT LIVE SITE'}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 text-accent transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          />
                        </a>
                      )}

                      {project.status === 'In Progress' && (
                        <span className="inline-flex items-center gap-2.5 border border-accent/35 bg-surface px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-foreground uppercase">
                          <span
                            aria-hidden="true"
                            className="inline-block size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(182,255,72,0.85)]"
                          />
                          <span>IN PROGRESS</span>
                        </span>
                      )}

                      {!project.liveUrl && project.status !== 'In Progress' && (
                        <span className="inline-flex items-center gap-2.5 border border-subtle px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
                          <Lock
                            aria-hidden="true"
                            className="size-3.5 text-accent/80"
                          />
                          <span>PRIVATE / INTERNAL PROJECT</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
