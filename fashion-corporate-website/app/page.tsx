import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { BrandIntro } from '@/components/brand-intro'
import { Craft } from '@/components/craft'
import { Collections } from '@/components/collections'
import { Sustainability } from '@/components/sustainability'
import { Careers } from '@/components/careers'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <BrandIntro />
      <Craft />
      <Collections />
      <Sustainability />
      <Careers />
      <SiteFooter />
    </main>
  )
}
