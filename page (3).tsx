import { Navbar }           from '@/components/shared/navbar'
import { Footer }           from '@/components/shared/footer'
import { HeroSection }      from '@/components/sections/hero'
import { FeaturesSection }  from '@/components/sections/features'
import { StatsSection }     from '@/components/sections/stats'
import { VoiceShowcaseSection } from '@/components/sections/voice-showcase'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <VoiceShowcaseSection />
      <Footer />
    </main>
  )
}
