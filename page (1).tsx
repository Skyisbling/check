@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

/* ─── Design Tokens ────────────────────────────────────────────── */
:root {
  /* Backgrounds */
  --background:        oklch(0.045 0.008 265);
  --surface-1:         oklch(0.08  0.010 265);
  --surface-2:         oklch(0.11  0.012 265);
  --surface-3:         oklch(0.14  0.010 265);

  /* Foregrounds */
  --foreground:        oklch(0.96  0.005 265);
  --foreground-muted:  oklch(0.55  0.010 265);
  --foreground-subtle: oklch(0.35  0.008 265);

  /* Brand — Electric Blue → Cyan */
  --primary:           oklch(0.62  0.22  240);
  --primary-glow:      oklch(0.70  0.25  240);
  --primary-dim:       oklch(0.40  0.14  240);
  --primary-foreground:oklch(0.98  0     0  );

  /* Accent — Teal */
  --accent:            oklch(0.68  0.16  195);
  --accent-foreground: oklch(0.98  0     0  );

  /* Semantic */
  --success:           oklch(0.70  0.17  155);
  --warning:           oklch(0.78  0.20   75);
  --destructive:       oklch(0.60  0.25   25);
  --destructive-foreground: oklch(0.98 0  0  );

  /* UI Chrome */
  --border:            oklch(0.20  0.012 265);
  --border-bright:     oklch(0.30  0.018 265);
  --input:             oklch(0.10  0.010 265);
  --ring:              oklch(0.62  0.22  240);

  /* Cards & Popover */
  --card:              oklch(0.08  0.010 265);
  --card-foreground:   oklch(0.96  0.005 265);
  --popover:           oklch(0.09  0.010 265);
  --popover-foreground:oklch(0.96  0.005 265);

  /* Secondary */
  --secondary:         oklch(0.12  0.010 265);
  --secondary-foreground:oklch(0.96 0.005 265);
  --muted:             oklch(0.14  0.008 265);
  --muted-foreground:  oklch(0.50  0.010 265);

  /* Charts */
  --chart-1: oklch(0.62 0.22 240);
  --chart-2: oklch(0.68 0.16 195);
  --chart-3: oklch(0.70 0.17 155);
  --chart-4: oklch(0.78 0.20  75);
  --chart-5: oklch(0.68 0.22 300);

  /* Radius */
  --radius: 0.625rem;

  /* Sidebar */
  --sidebar:                   oklch(0.06  0.008 265);
  --sidebar-foreground:        oklch(0.96  0.005 265);
  --sidebar-primary:           oklch(0.62  0.22  240);
  --sidebar-primary-foreground:oklch(0.98  0     0  );
  --sidebar-accent:            oklch(0.12  0.010 265);
  --sidebar-accent-foreground: oklch(0.96  0.005 265);
  --sidebar-border:            oklch(0.18  0.010 265);
  --sidebar-ring:              oklch(0.62  0.22  240);

  /* Animation easing */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-out:    cubic-bezier(0.22, 1, 0.36, 1);
}

/* ─── Tailwind Theme Bridge ─────────────────────────────────────── */
@theme inline {
  --font-display: 'Syne', 'Syne Fallback', sans-serif;
  --font-sans:    'Outfit', 'Outfit Fallback', system-ui, sans-serif;
  --font-mono:    'DM Mono', 'DM Mono Fallback', monospace;

  --color-background:           var(--background);
  --color-foreground:           var(--foreground);
  --color-card:                 var(--card);
  --color-card-foreground:      var(--card-foreground);
  --color-popover:              var(--popover);
  --color-popover-foreground:   var(--popover-foreground);
  --color-primary:              var(--primary);
  --color-primary-foreground:   var(--primary-foreground);
  --color-secondary:            var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted:                var(--muted);
  --color-muted-foreground:     var(--muted-foreground);
  --color-accent:               var(--accent);
  --color-accent-foreground:    var(--accent-foreground);
  --color-destructive:          var(--destructive);
  --color-destructive-foreground:var(--destructive-foreground);
  --color-border:               var(--border);
  --color-input:                var(--input);
  --color-ring:                 var(--ring);
  --color-chart-1:              var(--chart-1);
  --color-chart-2:              var(--chart-2);
  --color-chart-3:              var(--chart-3);
  --color-chart-4:              var(--chart-4);
  --color-chart-5:              var(--chart-5);
  --radius-sm:  calc(var(--radius) - 4px);
  --radius-md:  calc(var(--radius) - 2px);
  --radius-lg:  var(--radius);
  --radius-xl:  calc(var(--radius) + 4px);
  --radius-2xl: calc(var(--radius) + 8px);
  --color-sidebar:                    var(--sidebar);
  --color-sidebar-foreground:         var(--sidebar-foreground);
  --color-sidebar-primary:            var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent:             var(--sidebar-accent);
  --color-sidebar-accent-foreground:  var(--sidebar-accent-foreground);
  --color-sidebar-border:             var(--sidebar-border);
  --color-sidebar-ring:               var(--sidebar-ring);
}

/* ─── Base Reset ────────────────────────────────────────────────── */
@layer base {
  *, *::before, *::after {
    @apply border-border outline-ring/50;
    box-sizing: border-box;
  }
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }
  body {
    @apply bg-background text-foreground;
    font-family: var(--font-sans);
  }
}

/* ─── Typography ────────────────────────────────────────────────── */
.font-display   { font-family: var(--font-display); }
.font-mono-data { font-family: var(--font-mono); font-feature-settings: 'tnum'; }

/* ─── Glow Effects ──────────────────────────────────────────────── */
.glow-blue {
  background: radial-gradient(ellipse 900px 500px at center,
    oklch(0.62 0.22 240 / 0.10), transparent);
}
.glow-blue-sm {
  background: radial-gradient(ellipse 400px 200px at center,
    oklch(0.62 0.22 240 / 0.15), transparent);
}
.glow-blue-intense {
  background: radial-gradient(ellipse 600px 350px at center,
    oklch(0.62 0.22 240 / 0.22), transparent);
}
.glow-teal {
  background: radial-gradient(ellipse 500px 250px at center,
    oklch(0.68 0.16 195 / 0.12), transparent);
}

/* ─── Text Gradients ────────────────────────────────────────────── */
.text-gradient {
  background: linear-gradient(135deg, #ffffff 0%, oklch(0.78 0.14 240) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.text-gradient-blue {
  background: linear-gradient(135deg, oklch(0.85 0.16 240) 0%, oklch(0.62 0.22 240) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.text-gradient-teal {
  background: linear-gradient(135deg, oklch(0.85 0.14 195) 0%, oklch(0.62 0.18 195) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ─── Glass Morphism ────────────────────────────────────────────── */
.glass {
  background: oklch(0.10 0.010 265 / 0.60);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid oklch(0.28 0.014 265 / 0.50);
}
.glass-bright {
  background: oklch(0.14 0.012 265 / 0.70);
  backdrop-filter: blur(24px) saturate(200%);
  -webkit-backdrop-filter: blur(24px) saturate(200%);
  border: 1px solid oklch(0.35 0.018 265 / 0.60);
}
.glass-card {
  background: linear-gradient(
    135deg,
    oklch(0.12 0.012 265 / 0.80) 0%,
    oklch(0.09 0.008 265 / 0.60) 100%
  );
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid oklch(0.25 0.015 265 / 0.50);
}

/* ─── Card Interactions ─────────────────────────────────────────── */
.card-hover {
  transition: transform 0.3s var(--ease-spring),
              box-shadow 0.3s ease,
              border-color 0.3s ease;
}
.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 48px -12px oklch(0 0 0 / 0.50),
              0 0 0 1px oklch(0.62 0.22 240 / 0.20);
  border-color: oklch(0.62 0.22 240 / 0.30);
}

/* ─── Primary Glow Button ───────────────────────────────────────── */
.btn-glow {
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}
.btn-glow::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 120%,
    oklch(0.80 0.22 240 / 0.30), transparent 70%);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.btn-glow:hover::before { opacity: 1; }
.btn-glow:hover {
  box-shadow: 0 0 24px oklch(0.62 0.22 240 / 0.50),
              0 0 48px oklch(0.62 0.22 240 / 0.25);
  transform: translateY(-2px);
}

/* ─── Neural Grid Pattern ───────────────────────────────────────── */
.neural-grid {
  background-image:
    linear-gradient(oklch(0.62 0.22 240 / 0.04) 1px, transparent 1px),
    linear-gradient(90deg, oklch(0.62 0.22 240 / 0.04) 1px, transparent 1px);
  background-size: 48px 48px;
}
.neural-grid-bright {
  background-image:
    linear-gradient(oklch(0.62 0.22 240 / 0.07) 1px, transparent 1px),
    linear-gradient(90deg, oklch(0.62 0.22 240 / 0.07) 1px, transparent 1px);
  background-size: 40px 40px;
}

/* ─── Scan Line ─────────────────────────────────────────────────── */
.scanline {
  position: relative;
  overflow: hidden;
}
.scanline::after {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    oklch(0.62 0.22 240 / 0.015) 2px,
    oklch(0.62 0.22 240 / 0.015) 4px
  );
  pointer-events: none;
}

/* ─── Waveform Bar Animation ────────────────────────────────────── */
@keyframes waveform-pulse {
  0%, 100% { transform: scaleY(0.3); }
  50%       { transform: scaleY(1);   }
}
.wave-bar {
  transform-origin: center bottom;
  animation: waveform-pulse var(--duration, 1.2s) ease-in-out infinite;
  animation-delay: var(--delay, 0s);
}

/* ─── Pulse Ring ────────────────────────────────────────────────── */
@keyframes pulse-ring {
  0%   { transform: scale(0.8); opacity: 0.8; }
  100% { transform: scale(2.0); opacity: 0;   }
}
.pulse-ring {
  animation: pulse-ring 2s ease-out infinite;
}
.pulse-ring-delay {
  animation: pulse-ring 2s ease-out 0.7s infinite;
}

/* ─── Breathing Orb ─────────────────────────────────────────────── */
@keyframes breathe {
  0%, 100% { transform: scale(1);    opacity: 0.6; }
  50%       { transform: scale(1.08); opacity: 1;   }
}
.breathe { animation: breathe 4s ease-in-out infinite; }

/* ─── Shimmer ───────────────────────────────────────────────────── */
@keyframes shimmer {
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
}
.shimmer-text {
  background: linear-gradient(
    90deg,
    oklch(0.96 0.005 265) 0%,
    oklch(0.70 0.22 240)  40%,
    oklch(0.96 0.005 265) 80%,
    oklch(0.70 0.22 240) 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 4s linear infinite;
}

/* ─── Stat Number Counter ───────────────────────────────────────── */
.stat-number {
  font-family: var(--font-mono);
  font-feature-settings: 'tnum';
  letter-spacing: -0.03em;
}

/* ─── Badge Variants ────────────────────────────────────────────── */
.badge-blue {
  background: oklch(0.62 0.22 240 / 0.12);
  border: 1px solid oklch(0.62 0.22 240 / 0.30);
  color: oklch(0.80 0.16 240);
}
.badge-teal {
  background: oklch(0.68 0.16 195 / 0.12);
  border: 1px solid oklch(0.68 0.16 195 / 0.30);
  color: oklch(0.80 0.12 195);
}
.badge-green {
  background: oklch(0.70 0.17 155 / 0.12);
  border: 1px solid oklch(0.70 0.17 155 / 0.30);
  color: oklch(0.80 0.12 155);
}
.badge-amber {
  background: oklch(0.78 0.20 75 / 0.12);
  border: 1px solid oklch(0.78 0.20 75 / 0.30);
  color: oklch(0.88 0.15 75);
}

/* ─── Scrollbar ─────────────────────────────────────────────────── */
::-webkit-scrollbar        { width: 6px; height: 6px; }
::-webkit-scrollbar-track  { background: var(--surface-1); }
::-webkit-scrollbar-thumb  {
  background: oklch(0.30 0.015 265);
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover { background: oklch(0.62 0.22 240 / 0.60); }

/* ─── Selection ─────────────────────────────────────────────────── */
::selection {
  background: oklch(0.62 0.22 240 / 0.30);
  color: oklch(0.96 0.005 265);
}
