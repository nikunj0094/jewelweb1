import { CollectionsSection } from '@/components/collections-section'
import { CraftSection } from '@/components/craft-section'
import { Hero } from '@/components/hero'
import { HouseStrip } from '@/components/house-strip'
import { JournalSection } from '@/components/journal-section'
import { ServicesSection } from '@/components/services-section'
import { VisitSection } from '@/components/visit-section'
import { WatchesSection } from '@/components/watches-section'
import { WorkshopSection } from '@/components/workshop-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <HouseStrip />
      <WorkshopSection />
      <CollectionsSection />
      <CraftSection />
      <WatchesSection />
      <JournalSection />
      <ServicesSection />
      <VisitSection />
    </>
  )
}
