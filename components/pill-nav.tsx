"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import gsap from "gsap"
import Image from "next/image"

export function PillNav() {
  const pathname = usePathname()
  const navRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLDivElement>(null)

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/analyze", label: "Analyze" },
    { href: "/waitlist", label: "Waitlist" },
    { href: "/contact", label: "Contact" },
  ]

  useEffect(() => {
    if (!navRef.current || !pillRef.current) return

    const activeLink = navRef.current.querySelector(`a[href="${pathname}"]`) as HTMLElement
    if (activeLink) {
      gsap.to(pillRef.current, {
        x: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        duration: 0.3,
        ease: "power2.out",
      })
    }
  }, [pathname])

  return (
    <>
      <div className="fixed top-6 left-6 z-50 flex items-center gap-3">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo.png"
            alt="Praevis X"
            width={40}
            height={40}
            className="w-10 h-10 transition-transform group-hover:scale-110"
          />
          <span className="text-xl font-bold text-white tracking-tight">Praevis X</span>
        </Link>
      </div>

      <nav
        ref={navRef}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 backdrop-blur-xl bg-white/10 border border-white/20 rounded-full px-2 py-2 shadow-lg"
      >
        <div className="relative flex items-center gap-1">
          <div ref={pillRef} className="absolute h-8 bg-white/20 rounded-full transition-all" style={{ width: 0 }} />
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative z-10 px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                pathname === link.href ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  )
}
