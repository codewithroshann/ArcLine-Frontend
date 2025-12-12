"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed w-full top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img src="/images/full-logo.png" alt="ArcLine" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link href="/services" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Services
            </Link>
            <Link href="/about" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              About
            </Link>
            <Link href="/portfolio" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Portfolio
            </Link>
            <Link href="/contact" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="hidden md:inline-flex px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-primary-foreground  font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-colors   active:scale-95"
          >
            Get Started
          </Link>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-foreground">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <Link href="/services" className="block px-4 py-2 text-foreground/80 hover:text-primary">
              Services
            </Link>
            <Link href="/about" className="block px-4 py-2 text-foreground/80 hover:text-primary">
              About
            </Link>
            <Link href="/portfolio" className="block px-4 py-2 text-foreground/80 hover:text-primary">
              Portfolio
            </Link>
            <Link href="/contact" className="block px-4 py-2 text-foreground/80 hover:text-primary">
              Contact
            </Link>
            <Link
              href="/contact"
              className="w-full mt-4 block px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-center"
            >
              Get Started
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
