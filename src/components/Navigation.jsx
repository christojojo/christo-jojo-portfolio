import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SELECTED WORK', href: '#projects' },
  { label: 'CAPABILITIES', href: '#capabilities' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState(null)
  const navRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    let rafId = null
    let sectionCache = null

    const getSections = () => {
      if (!sectionCache) {
        sectionCache = NAV_LINKS.map((link) => ({
          href: link.href,
          el: document.querySelector(link.href),
        }))
      }
      return sectionCache
    }

    const updateActiveSection = () => {
      rafId = null
      const scrollY = window.scrollY
      if (scrollY <= 12) {
        setActiveHref(null)
        return
      }

      const viewportHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (scrollY + viewportHeight >= docHeight - 40) {
        setActiveHref('#contact')
        return
      }

      const activationThreshold = Math.min(viewportHeight * 0.35, 280)
      let current = null

      for (const { href, el } of getSections()) {
        if (!el) continue
        if (el.getBoundingClientRect().top <= activationThreshold) {
          current = href
        }
      }

      setActiveHref(current)
    }

    const handleScrollOrResize = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateActiveSection)
    }

    handleScrollOrResize()
    window.addEventListener('scroll', handleScrollOrResize, { passive: true })
    window.addEventListener('resize', handleScrollOrResize, { passive: true })

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', handleScrollOrResize)
      window.removeEventListener('resize', handleScrollOrResize)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen])

  return (
    <header
      ref={navRef}
      data-nav-bar
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        menuOpen
          ? 'bg-background'
          : 'bg-gradient-to-b from-background/95 via-background/75 to-transparent backdrop-blur-[2px]'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="container-main flex items-center justify-between gap-4 py-3.5 sm:py-5 md:py-6"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:flex-none lg:flex-row lg:items-center lg:gap-7">
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <a
              data-nav-brand
              href="#top"
              className="font-display text-[1.0625rem] leading-none font-bold tracking-[0.05em] whitespace-nowrap text-foreground uppercase transition-colors duration-200 hover:text-accent min-[360px]:text-[1.125rem] md:text-[1.125rem]"
            >
              CHRISTO JOJO
            </a>

            <button
              ref={menuButtonRef}
              data-nav-menu-btn
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 border border-subtle px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] text-foreground uppercase transition-colors duration-200 hover:border-accent hover:text-accent sm:min-h-[44px] sm:px-3.5 md:hidden"
            >
              <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
              {menuOpen ? (
                <X className="size-3.5" aria-hidden="true" />
              ) : (
                <Menu className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <div data-nav-status className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_rgba(182,255,72,0.8)]"
            />
            <span className="text-[10px] font-medium tracking-[0.12em] text-muted uppercase sm:text-[11px] sm:tracking-[0.14em]">
              OPEN TO OPPORTUNITIES
            </span>
          </div>
        </div>

        <ul className="hidden items-center gap-5 md:flex lg:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href
            return (
              <li key={link.label} data-nav-link>
                <a
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`text-[11px] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors duration-300 hover:text-accent ${
                    isActive ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-b border-subtle bg-background shadow-[0_24px_48px_rgba(0,0,0,0.85)] md:hidden"
        >
          <ul className="container-main flex flex-col divide-y divide-subtle py-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setActiveHref(link.href)
                      setMenuOpen(false)
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group flex min-h-[48px] items-center justify-between py-3 font-display text-sm font-medium tracking-[0.12em] uppercase transition-colors duration-300 hover:text-accent ${
                      isActive ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`text-xs transition-colors duration-300 group-hover:text-accent ${
                        isActive ? 'text-accent' : 'text-muted'
                      }`}
                      aria-hidden="true"
                    >
                      /
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}
