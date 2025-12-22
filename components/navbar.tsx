"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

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
        <Link href="#services" className="hover:text-primary transition-colors">
          Services
        </Link>
        <Link href="#process" className="hover:text-primary transition-colors">
          Process
        </Link>
        <Link href="#projects" className="hover:text-primary transition-colors">
          Projects
        </Link>
        <Link
          href="#contact"
          className="bg-primary text-primary-foreground px-6 py-2 hover:bg-primary/90 transition-colors"
        >
          Consultation
        </Link>
      </div>

      <button className="md:hidden text-primary">
        <div className="w-6 h-0.5 bg-current mb-1.5" />
        <div className="w-6 h-0.5 bg-current" />
      </button>
    </nav>
  )
}
