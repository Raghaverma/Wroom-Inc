"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 py-6 px-6 md:px-12 flex justify-between items-center",
        scrolled ? "bg-background/80 backdrop-blur-md border-b py-4" : "bg-transparent",
      )}
    >
      <Link href="/" className="text-2xl font-bold tracking-tighter uppercase font-sans">
        Wroom<span className="text-primary italic">.</span>
      </Link>

      <div className="hidden md:flex gap-8 items-center text-sm uppercase tracking-widest font-medium">
        <Link href="/services" className="hover:text-primary transition-colors">
          Services
        </Link>
        <Link href="/process" className="hover:text-primary transition-colors">
          Process
        </Link>
        <Link href="/projects" className="hover:text-primary transition-colors">
          Projects
        </Link>
        <Link
          href="#contact"
          className="bg-primary text-primary-foreground px-6 py-2 hover:bg-primary/90 transition-colors"
        >
          Consultation
        </Link>
      </div>

      <button
        className="md:hidden text-primary"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileMenuOpen}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-md border-b md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-6 p-8 text-sm uppercase tracking-widest font-medium">
            <Link
              href="/services"
              className="hover:text-primary transition-colors py-2 border-b border-border/50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/process"
              className="hover:text-primary transition-colors py-2 border-b border-border/50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Process
            </Link>
            <Link
              href="/projects"
              className="hover:text-primary transition-colors py-2 border-b border-border/50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </Link>
            <Link
              href="#contact"
              className="bg-primary text-primary-foreground px-6 py-4 text-center hover:bg-primary/90 transition-colors mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Consultation
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
