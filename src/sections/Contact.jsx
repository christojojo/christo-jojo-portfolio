import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowUp, ArrowUpRight, Download } from 'lucide-react'
import { gsap, ScrollTrigger, SplitText } from '../animations/gsapConfig.js'
import { useDeferredSectionMotion } from '../animations/useDeferredSectionMotion.js'

const CV_PATH = `${import.meta.env.BASE_URL}cv/ChristoJojo.pdf`

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/christo-jojo-32a085212',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/christojojo',
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const sectionReady = useDeferredSectionMotion(sectionRef)
  const currentYear = new Date().getFullYear()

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

          const eyebrowLine = section.querySelector('[data-cnt-eyebrow-line]')
          const eyebrowText = section.querySelector('[data-cnt-eyebrow-text]')
          const eyebrowMeta = section.querySelector('[data-cnt-eyebrow-meta]')
          const headingLines = section.querySelectorAll('[data-cnt-line]')
          const ornament = section.querySelector('[data-cnt-ornament]')
          const dividers = section.querySelectorAll('[data-cnt-divider]')
          const staggerItems = section.querySelectorAll('[data-cnt-stagger]')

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

          if (eyebrowMeta) {
            tl.from(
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
            tl.from(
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
            tl.from(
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

          if (ornament) {
            tl.from(
              ornament,
              {
                scale: 0.88,
                opacity: 0,
                duration: isDesktop ? 0.85 : 0.65,
                clearProps: 'transform,opacity',
              },
              0.16,
            )
          }

          if (dividers.length) {
            tl.from(
              dividers,
              {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 0.75,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0.24,
            )
          }

          if (staggerItems.length) {
            tl.from(
              staggerItems,
              {
                y: isDesktop ? 16 : 10,
                opacity: 0,
                duration: isDesktop ? 0.65 : 0.5,
                stagger: isDesktop ? 0.05 : 0.035,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0.22,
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
    <footer
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-x-clip border-t border-subtle bg-background pt-14 pb-8 sm:pt-20 sm:pb-10 md:scroll-mt-24 md:pt-28 lg:pt-32"
    >
      <div className="container-main">
        {/* Section header strip */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:mb-10 md:mb-12">
          <div className="flex items-center gap-3">
            <span
              data-cnt-eyebrow-line
              className="h-px w-6 shrink-0 bg-accent/80 sm:w-8"
              aria-hidden="true"
            />
            <span className="overflow-hidden">
              <span
                data-cnt-eyebrow-text
                className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase sm:text-[11px]"
              >
                06 // CONTACT
              </span>
            </span>
          </div>

          <span
            data-cnt-eyebrow-meta
            className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase sm:text-[11px]"
          >
            INITIATE CONVERSATION
          </span>
        </div>

        {/* Top editorial band: oversized heading + CSS geometric decoration & CV action */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:items-end md:gap-10 lg:gap-14">
          <div className="md:col-span-8">
            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.25rem,5.8vw,4.75rem)] leading-[0.94] font-bold tracking-[-0.03em] text-foreground uppercase"
            >
              <span data-cnt-line className="block">
                LET&apos;S CREATE
              </span>
              <span data-cnt-line className="block">
                SOMETHING <span className="text-accent">GREAT.</span>
              </span>
            </h2>

            <p
              data-cnt-stagger
              className="mt-6 max-w-xl text-sm leading-relaxed text-foreground/90 sm:text-base md:text-lg"
            >
              Have a project in mind or an opportunity to discuss? I&apos;d love
              to hear from you.
            </p>
          </div>

          {/* Distinctive CSS geometric composition + prominent Download CV CTA */}
          <div className="flex flex-col items-start gap-6 md:col-span-4 md:items-end">
            <div
              data-cnt-ornament
              aria-hidden="true"
              className="relative hidden size-28 items-center justify-center border border-subtle bg-surface/50 md:flex"
            >
              <span className="absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-white/25" />
              <span className="absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-white/25" />
              <span className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-white/25" />
              <span className="absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-white/25" />

              <div className="size-16 rounded-full border border-white/15" />
              <div
                className="absolute size-12 rounded-full border border-accent/45"
                style={{ transform: 'rotate(-24deg) scaleY(0.55)' }}
              />
              <span className="absolute size-2 rounded-full bg-accent shadow-[0_0_14px_rgba(182,255,72,0.9)]" />
            </div>

            <div data-cnt-stagger className="w-full sm:w-auto">
              <a
                href={CV_PATH}
                download="Christo-Jojo-CV.pdf"
                type="application/pdf"
                className="group inline-flex w-full items-center justify-center gap-3 bg-accent px-6 py-3.5 font-display text-xs font-bold tracking-[0.14em] text-background uppercase transition-colors duration-200 hover:bg-foreground sm:w-auto"
              >
                <Download
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                />
                <span>DOWNLOAD CV</span>
              </a>
            </div>
          </div>
        </div>

        {/* Middle asymmetric contact matrix */}
        <div className="relative mt-12 pt-10 sm:mt-16 sm:pt-12">
          <div
            data-cnt-divider
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-subtle"
          />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10 lg:gap-14">
            {/* Direct communication & social links */}
            <div className="flex flex-col gap-8 md:col-span-7">
              <div data-cnt-stagger>
                <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                  DIRECT EMAIL
                </span>
                <a
                  href="mailto:christojojo40@gmail.com"
                  className="group mt-2.5 inline-flex max-w-full items-center gap-2.5 border-b border-subtle pb-2 font-display text-[clamp(1.05rem,4.5vw,1.5rem)] font-bold tracking-[-0.02em] text-foreground transition-colors duration-200 hover:border-accent hover:text-accent lg:gap-3 lg:text-[2rem]"
                >
                  <span>christojojo40@gmail.com</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
                <div data-cnt-stagger>
                  <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                    PHONE
                  </span>
                  <a
                    href="tel:+917994836963"
                    className="mt-1 inline-block py-1.5 text-sm font-medium tracking-[0.02em] text-foreground transition-colors duration-200 hover:text-accent sm:text-base"
                  >
                    +91 7994836963
                  </a>
                </div>

                <div data-cnt-stagger>
                  <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                    SOCIAL PROFILES
                  </span>
                  <ul className="mt-2 flex flex-wrap items-center gap-3">
                    {SOCIAL_LINKS.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex min-h-[42px] items-center gap-2 border border-subtle bg-surface px-3.5 py-2 text-xs font-medium tracking-[0.08em] text-foreground uppercase transition-colors duration-200 hover:border-accent hover:text-accent"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Location, relocation & availability */}
            <div className="flex flex-col gap-6 border-t border-subtle pt-8 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <div data-cnt-stagger>
                <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                  LOCATION
                </span>
                <p className="mt-1.5 text-sm font-medium text-foreground sm:text-base">
                  Kerala, India
                </p>
              </div>

              <div data-cnt-stagger>
                <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                  RELOCATION
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/90 sm:text-base">
                  Dubai relocation considered.
                </p>
              </div>

              <div data-cnt-stagger>
                <span className="block text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                  AVAILABILITY
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/90 sm:text-base">
                  Open to suitable full-time and freelance opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom bar */}
        <div className="relative mt-14 pt-6 sm:mt-16 sm:pt-8">
          <div
            data-cnt-divider
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-subtle"
          />

          <div
            data-cnt-stagger
            className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href="#top"
                className="font-display text-sm font-bold tracking-[0.08em] text-foreground uppercase transition-colors duration-200 hover:text-accent"
              >
                CHRISTO JOJO
              </a>
              <span className="text-[11px] tracking-[0.12em] text-muted uppercase">
                © {currentYear} Christo K Jojo. All rights reserved.
              </span>
            </div>

            <a
              href="#top"
              className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-muted uppercase transition-colors duration-200 hover:text-accent"
            >
              <span>BACK TO TOP</span>
              <span className="inline-flex size-6 items-center justify-center rounded-full border border-subtle text-accent transition-colors duration-200 group-hover:border-accent">
                <ArrowUp
                  aria-hidden="true"
                  className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
