'use client'

import { motion }          from 'framer-motion'
import { Navbar }          from '@/components/shared/navbar'
import { Footer }          from '@/components/shared/footer'
import { WaveformViz }     from '@/components/dashboard/waveform-viz'
import { HealthMetrics }   from '@/components/dashboard/health-metrics'
import { SessionHistory }  from '@/components/dashboard/session-history'
import { Activity, CalendarDays, Flame, TrendingUp } from 'lucide-react'

const HEADER_STATS = [
  { icon: Activity,      label: 'Streak',      value: '14 days',  color: '#f59e0b', badge: 'badge-amber' },
  { icon: TrendingUp,    label: 'Avg Score',   value: '74 / 100', color: '#3b82f6', badge: 'badge-blue'  },
  { icon: Flame,         label: 'Best Score',  value: '91',       color: '#10b981', badge: 'badge-green' },
  { icon: CalendarDays,  label: 'Sessions',    value: '47 total', color: '#8b5cf6', badge: 'badge-teal'  },
]

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-mono-data text-muted-foreground tracking-widest mb-2">
            DASHBOARD · {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Good morning, <span className="text-gradient-blue">Alex</span> ✦
          </h1>
          <p className="text-muted-foreground mt-2">
            Your wellness score improved 8% this week. Keep up the consistency.
          </p>
        </motion.div>

        {/* Top stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {HEADER_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass-card rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                <span className="text-xs font-mono-data text-muted-foreground tracking-wider">
                  {stat.label.toUpperCase()}
                </span>
              </div>
              <p className="stat-number text-2xl font-bold text-foreground">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column — recorder + history */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <WaveformViz />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <SessionHistory />
            </motion.div>
          </div>

          {/* Right column — metrics */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <HealthMetrics />
          </motion.div>
        </div>

        {/* AI insights banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 rounded-2xl p-6 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, oklch(0.10 0.014 265 / 0.90), oklch(0.08 0.010 265 / 0.80))',
            border: '1px solid oklch(0.62 0.22 240 / 0.25)',
          }}
        >
          <div className="absolute inset-0 neural-grid opacity-50 pointer-events-none" />
          <div
            className="absolute top-0 right-0 w-64 h-32 pointer-events-none"
            style={{ background: 'radial-gradient(circle, oklch(0.62 0.22 240 / 0.12), transparent 70%)' }}
          />
          <div className="relative flex items-start gap-4">
            <div
              className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center text-lg"
              style={{ background: 'oklch(0.62 0.22 240 / 0.15)', border: '1px solid oklch(0.62 0.22 240 / 0.30)' }}
            >
              ✦
            </div>
            <div>
              <p className="text-xs font-mono-data text-primary tracking-widest mb-2">
                WEEKLY AI INSIGHT
              </p>
              <p className="text-sm text-foreground leading-relaxed max-w-2xl">
                Over the past 14 days, your stress index peaks on <strong>Tuesday afternoons</strong> and
                drops to its lowest on <strong>Saturday mornings</strong>. Your vocal clarity score
                correlates strongly with sleep duration — sessions recorded after 7+ hours of sleep
                average <strong>12 points higher</strong> than those after shorter nights.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  )
}
