'use client'

import { useState } from 'react'
import { ArrowLeft, Building2, CheckCircle2, Sparkles, Send, Globe, Layers, Award, FileText, Handshake } from 'lucide-react'
import Link from 'next/link'

const PARTNER_CATEGORIES = [
  { id: 'fabric', label: '원단/소재 파트너사', desc: '고품질 천연 원단, 울, 리넨, 친환경 가공 섬유 전문 업체' },
  { id: 'brand', label: '디자이너 브랜드 입점', desc: '소담의 무드와 어울리는 독립 컨템포러리/디자이너 브랜드' },
  { id: 'atelier', label: '제작/봉제 아뜰리에', desc: '숙련된 손길과 기술력을 보유한 의류 제작 및 봉제 파트너' },
  { id: 'accessory', label: '잡화 & 액세서리', desc: '가죽 제품, 수제화, 주얼리 등 어울리는 일상 품격 잡화' },
]

const FEATURED_PARTNERS = [
  {
    name: '한솔 천연 텍스타일',
    type: '원단 파트너사',
    tag: '오가닉 린넨 & 펠트 울',
    desc: '30년간 친환경 염색과 고품질 천연 섬유만을 고집해온 성수동 원단 공방입니다. 소담과 함께 시즌 메인 오가닉 린넨을 공동 개발하고 있습니다.',
    location: '서울 성동구',
    website: 'https://example.com/hansol',
  },
  {
    name: '아틀리에 루체 (Luce)',
    type: '디자이너 브랜드',
    tag: '미니멀 클래식 잡화',
    desc: '시간이 지나도 가치를 잃지 않는 수제 가축 잡화를 제작합니다. 소담 팝업 및 기획전을 통해 가죽 라인을 선보이고 있습니다.',
    location: '서울 종로구',
    website: 'https://example.com/luce',
  },
]

export function PartnerOnboarding() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [category, setCategory] = useState('fabric')
  const [formData, setFormData] = useState({
    companyName: '',
    brandName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    prSummary: '',
    strengths: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  return (
    <div className="pt-24 pb-20 lg:pt-32 lg:pb-28 bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          메인 페이지로 돌아가기
        </Link>

        {/* Header Section */}
        <div className="border-b border-border pb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              상시 모집 · 브랜드 파트너십
            </span>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              입점 & 자사 PR 센터
            </span>
          </div>

          <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            소담(SODAM) 입점 & 파트너십 신청
          </h1>

          <p className="mt-4 text-lg text-muted-foreground max-w-3xl leading-relaxed">
            정직한 소재와 장인정신의 가치를 공유할 브랜드, 원단 파트너사, 디자이너 공방을 기다립니다. 
            아래에 회사와 브랜드의 PR 정보를 등록하시면 담당 검토 후 파트너십 미팅을 안내해 드립니다.
          </p>

          {/* Key Advantages Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="p-5 rounded-xl border border-border bg-card/60">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-accent/10 text-accent">
                  <Handshake className="size-5" />
                </div>
                <h3 className="font-semibold text-foreground">투명한 파트너십</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                안정적인 직거래와 정직한 정산 시스템으로 파트너사와 함께 지속 가능한 상생 관계를 맺습니다.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card/60">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-accent/10 text-accent">
                  <Sparkles className="size-5" />
                </div>
                <h3 className="font-semibold text-foreground">브랜드 PR 기획전</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                소담 고객층을 대상으로 입점 파트너사의 제작 스토리와 브랜드 가치를 소개하는 전용 PR 기획전을 지원합니다.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card/60">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-accent/10 text-accent">
                  <Globe className="size-5" />
                </div>
                <h3 className="font-semibold text-foreground">컬렉션 공동 개발</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                시즌 컬렉션에 원단 디벨롭 및 콜라보레이션 제품으로 참여하여 시너지를 극대화할 수 있습니다.
              </p>
            </div>
          </div>
        </div>

        {/* 입점 지원 분야 선택 */}
        <div className="mt-12 space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-accent/10 text-xs font-sans text-accent">01</span>
              입점 모집 분야 (Partnership Categories)
            </h2>
            <p className="text-sm text-muted-foreground mt-1">입점하고자 하는 파트너십 영역을 확인하세요.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PARTNER_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`cursor-pointer rounded-xl border p-5 transition-all ${
                  category === cat.id
                    ? 'border-accent bg-accent/5 ring-1 ring-accent'
                    : 'border-border bg-card hover:border-accent/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-foreground text-base">{cat.label}</h3>
                  <span className={`size-4 rounded-full border flex items-center justify-center ${
                    category === cat.id ? 'border-accent bg-accent text-accent-foreground' : 'border-muted-foreground'
                  }`}>
                    {category === cat.id && <CheckCircle2 className="size-3" />}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 입점 파트너 회사 PR & 신청서 */}
        <div className="mt-14 space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-accent/10 text-xs font-sans text-accent">02</span>
              파트너 회사 PR 및 입점 신청서 작성
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              자사/브랜드의 강점과 시그니처 특징을 간단히 소개해주시면 입점 담당자가 빠르게 검토합니다.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 lg:p-8">
            {formSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/20 text-accent">
                  <CheckCircle2 className="size-9" />
                </div>
                <h3 className="font-serif text-3xl font-semibold text-foreground">입점 PR 신청이 접수되었습니다!</h3>
                <p className="text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
                  소담 파트너십 담당팀이 작성해주신 회사 PR 자료를 검토한 후 입력해주신 이메일 및 연락처로 3일 이내에 미팅을 안내해 드리겠습니다.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false)
                    setFormData({
                      companyName: '',
                      brandName: '',
                      contactName: '',
                      email: '',
                      phone: '',
                      website: '',
                      prSummary: '',
                      strengths: '',
                    })
                  }}
                  className="mt-6 rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  새 입점 신청서 작성하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">
                      회사명 (법인/사업자명) *
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                      <input
                        type="text"
                        required
                        placeholder="(주)소담 텍스타일"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full rounded-lg border border-border bg-background pl-9 pr-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">
                      브랜드명 / 서비스명 (선택)
                    </label>
                    <div className="relative">
                      <Layers className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="예: SODAM Fabric Lab"
                        value={formData.brandName}
                        onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                        className="w-full rounded-lg border border-border bg-background pl-9 pr-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">담당자 성함 *</label>
                    <input
                      type="text"
                      required
                      placeholder="김파트너 팀장"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">이메일 주소 *</label>
                    <input
                      type="email"
                      required
                      placeholder="partner@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">연락처 *</label>
                    <input
                      type="tel"
                      required
                      placeholder="010-0000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    회사 웹사이트 / 룩북 / 포트폴리오 URL
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                    <input
                      type="url"
                      placeholder="https://company.com 또는 노션/드라이브 링크"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background pl-9 pr-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    브랜드 / 회사 자기 PR 소개 (개요 & 역사) *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="회사의 설립 목적, 시그니처 제품/소재라인, 주력 기술 및 브랜드가 추구하는 방향성을 작성해 주세요."
                    value={formData.prSummary}
                    onChange={(e) => setFormData({ ...formData, prSummary: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    소담과의 차별화된 제안 및 파트너십 강점
                  </label>
                  <textarea
                    rows={3}
                    placeholder="소담과 컬래버레이션하고 싶은 소재 및 상품 기획안, 경쟁사 대비 자사만의 강점을 적어주시면 더욱 좋습니다."
                    value={formData.strengths}
                    onChange={(e) => setFormData({ ...formData, strengths: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  ></textarea>
                </div>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    * 작성하신 회사 PR 정보는 소담 파트너십 검토 목적으로만 안전하게 사용됩니다.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity shadow-md"
                  >
                    <Send className="size-4" />
                    회사 PR 및 입점 신청하기
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* 파트너사 PR 우수 사례 쇼케이스 */}
        <div className="mt-16 space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-accent/10 text-xs font-sans text-accent">03</span>
              입점 파트너사 PR 쇼케이스 (Partner Highlights)
            </h2>
            <p className="text-sm text-muted-foreground mt-1">소담과 함께 시너지를 내고 있는 우수 파트너사 PR 예시입니다.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {FEATURED_PARTNERS.map((partner) => (
              <div key={partner.name} className="rounded-xl border border-border bg-card p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                    {partner.type}
                  </span>
                  <span className="text-xs text-muted-foreground">{partner.location}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">{partner.name}</h3>
                <p className="text-xs font-medium text-accent">{partner.tag}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{partner.desc}</p>
                <div className="pt-2 border-t border-border">
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-accent transition-colors"
                  >
                    <FileText className="size-3.5" />
                    파트너사 PR 정보 상세보기
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
