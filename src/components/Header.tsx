import { useEffect, useState } from "react"

const links = [
  { href: "#findings", label: "Findings" },
  { href: "#plants", label: "Plants" },
  { href: "#communities", label: "Communities" },
  { href: "#laboratory", label: "Laboratory" },
  { href: "#pathway", label: "Pathway" },
  { href: "#team", label: "Team" },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="wrap header-bar">
        <a
          className="brand"
          href="#top"
          aria-label="VECTRA, Partido State University, Natural Products Research Center"
        >
          <img
            src="/media/logos/psu.png"
            alt=""
            width={640}
            height={620}
          />
          <img
            src="/media/logos/nprc.png"
            alt="Natural Products Research Center"
            width={640}
            height={617}
          />
          <span>
            <strong>VECTRA</strong>
            Partido State University
          </span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
