'use client'

import Link from 'next/link'
import { Mic2, Github, Twitter, Linkedin } from 'lucide-react'
import { NAV_LINKS, SITE_META } from '@/lib/constants'

const LEGAL = [
  { href: '/privacy',       label: 'Privacy Policy' },
  { href: '/terms',         label: 'Terms of Service' },
  { href: '/hipaa',         label: 'HIPAA Notice'   },
  { href: '/accessibility', label: 'Accessibility'  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 mt-32">
      {/* Top glow */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, oklch(0.62 0.22 240 / 0.40), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4 w-fit">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, oklch(0.62 0.22 240) 0%, oklch(0.68 0.16 195) 100%)' }}
              >
                <Mic2 className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-semibold tracking-widest font-display">
                VOICE<span className="text-gradient-blue">MIND</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mb-6">
              {SITE_META.description}
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: 'https://github.com',   icon: Github   },
                { href: 'https://twitter.com',  icon: Twitter  },
                { href: 'https://linkedin.com', icon: Linkedin },
              ].map(({ href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground mb-4 font-mono-data">
              NAVIGATION
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground mb-4 font-mono-data">
              LEGAL & COMPLIANCE
            </p>
            <ul className="space-y-2.5">
              {LEGAL.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground font-mono-data">
            © {new Date().getFullYear()} VoiceMind Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-muted-foreground font-mono-data">
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
