"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <img src="/images/full-logo.png" alt="ArcLine" className="h-10 w-auto mb-4" />
            <p className="text-foreground/60 text-sm">Shaping ideas into digital reality with innovative solutions.</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Software Development
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  App Development
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Marketing Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Get In Touch</h4>
            <p className="text-foreground/60 text-sm mb-2">Email: hello@arcline.com</p>
            <p className="text-foreground/60 text-sm mb-4">Phone: +1 (555) 123-4567</p>
            <div className="flex gap-4">
              <a href="#" className="text-primary hover:text-accent transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-primary hover:text-accent transition-colors">
                Twitter
              </a>
              <a href="#" className="text-primary hover:text-accent transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-foreground/60">
            <p>&copy; 2025 ArcLine. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
