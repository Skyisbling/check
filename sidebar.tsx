'use client'

import { motion } from 'framer-motion'

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden>

      {/* Neural grid */}
      <div className="absolute inset-0 neural-grid opacity-100" />

      {/* Primary deep-blue orb — top-left */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 700, height: 700,
          background: 'radial-gradient(circle, oklch(0.62 0.22 240 / 0.09) 0%, transparent 70%)',
          top: '-15%', left: '-12%',
        }}
        animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Teal orb — top-right */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle, oklch(0.68 0.16 195 / 0.07) 0%, transparent 70%)',
          top: '5%', right: '-8%',
        }}
        animate={{ x: [0, -60, 0], y: [0, 80, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Blue orb — bottom-center */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 600, height: 600,
          background: 'radial-gradient(circle, oklch(0.62 0.22 240 / 0.06) 0%, transparent 70%)',
          bottom: '-10%', left: '25%',
        }}
        animate={{ x: [0, 50, 0], y: [0, -40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
      />

      {/* Purple accent orb */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 350, height: 350,
          background: 'radial-gradient(circle, oklch(0.68 0.22 300 / 0.05) 0%, transparent 70%)',
          bottom: '20%', right: '10%',
        }}
        animate={{ x: [0, -40, 0], y: [0, -50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 9 }}
      />

      {/* Horizontal scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, oklch(0.62 0.22 240 / 0.25), transparent)',
          top: '40%',
        }}
        animate={{ opacity: [0, 0.6, 0], scaleX: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, oklch(0.68 0.16 195 / 0.20), transparent)',
          top: '70%',
        }}
        animate={{ opacity: [0, 0.5, 0], scaleX: [0.3, 1, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />

      {/* Floating particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width:  i % 3 === 0 ? 4 : 2,
            height: i % 3 === 0 ? 4 : 2,
            background: i % 2 === 0
              ? 'oklch(0.62 0.22 240 / 0.40)'
              : 'oklch(0.68 0.16 195 / 0.35)',
            top:  `${10 + (i * 7.3) % 80}%`,
            left: `${5  + (i * 8.1) % 90}%`,
          }}
          animate={{
            y:       [0, -(20 + i * 3), 0],
            opacity: [0.2, 0.7, 0.2],
            scale:   [1, 1.4, 1],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat:   Infinity,
            ease:     'easeInOut',
            delay:    i * 0.4,
          }}
        />
      ))}

      {/* Bottom edge gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64"
        style={{
          background: 'linear-gradient(to bottom, transparent, oklch(0.045 0.008 265))',
        }}
      />
    </div>
  )
}
