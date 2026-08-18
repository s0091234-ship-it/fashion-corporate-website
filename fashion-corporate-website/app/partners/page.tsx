import { SiteHeader } from '@/components/site-header'
import { PartnerOnboarding } from '@/components/partner-onboarding'
import { SiteFooter } from '@/components/site-footer'

export const metadata = {
  title: '입점 문의 & 파트너사 PR | 소담 (SODAM)',
  description: '소담(SODAM)과 함께할 원단/소재 파트너사, 디자이너 브랜드의 입점 및 회사 PR 신청 페이지입니다.',
}

export default function PartnersPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PartnerOnboarding />
      <SiteFooter />
    </main>
  )
}
