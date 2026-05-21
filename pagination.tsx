'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mic2, Activity } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'

export function Navbar() {
  const pathname = usePathname()

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      {/* Top accent line */}
      <div
        className="h-px w-full"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, oklch(0.62 0.22 240 / 0.50) 50%, transparent 100%)',
        }}
      />

      <nav className="glass border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.62 0.22 240) 0%, oklch(0.68 0.16 195) 100%)',
                  boxShadow: '0 0 16px oklch(0.62 0.22 240 / 0.40)',
                }}
              >
                <Mic2 className="w-4 h-4 text-white" />
              </div>
              <motion.div
                className="absolute inset-0 rounded-xl"
                style={{ background: 'oklch(0.62 0.22 240 / 0.30)' }}
                animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
              />
            </div>
            <span className="text-base font-semibold tracking-widest text-foreground font-display">
              VOICE<span className="text-gradient-blue">MIND</span>
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm rounded-lg transition-colors"
                  style={{
                    color: active
                      ? 'oklch(0.96 0.005 265)'
                      : 'oklch(0.55 0.010 265)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'oklch(0.62 0.22 240 / 0.12)', border: '1px solid oklch(0.62 0.22 240 / 0.20)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              )
            })}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full badge-green text-xs font-mono-data">
              <Activity className="w-3 h-3" />
              Live
            </div>
            <Link
              href="/contact"
              className="btn-glow px-5 py-2 rounded-xl text-sm font-semibold text-white"
              style={{
                background: 'linear-gradient(135deg, oklch(0.58 0.22 240) 0%, oklch(0.52 0.20 240) 100%)',
                boxShadow: '0 0 20px oklch(0.62 0.22 240 / 0.30)',
              }}
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </motion.header>
  )
}
