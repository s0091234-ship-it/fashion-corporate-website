import { SiteHeader } from '@/components/site-header'
import { MdJobDetail } from '@/components/md-job-detail'
import { SiteFooter } from '@/components/site-footer'

export const metadata = {
  title: '채용정보 - 패션 & 소재 개발 MD | 소담 (SODAM)',
  description: '오래 남을 옷을 함께 만들 패션 & 소재 개발 MD 자격 요건 및 채용정보를 확인하세요.',
}

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <MdJobDetail />
      <SiteFooter />
    </main>
  )
}
