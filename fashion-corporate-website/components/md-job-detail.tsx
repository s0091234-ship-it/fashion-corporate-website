'use client'

import { useState } from 'react'
import { ArrowLeft, CheckCircle2, Briefcase, MapPin, Clock, Award, Sparkles, Send, X } from 'lucide-react'
import Link from 'next/link'

export function MdJobDetail() {
  const [isApplyOpen, setIsApplyOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', portfolio: '', memo: '' })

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
              채용중 · 정규직
            </span>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              기획 & 소싱 팀
            </span>
          </div>

          <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            패션 & 소재 개발 MD (Merchandiser)
          </h1>

          <p className="mt-4 text-lg text-muted-foreground max-w-3xl leading-relaxed">
            소담(SODAM)의 브랜드 철학을 이해하고, 시간에 흔들리지 않는 옷을 만들기 위해 
            원단 소싱부터 시즌 라인업 기획, 상품 마진 및 수율까지 브랜드의 결을 완성할 MD를 모십니다.
          </p>

          {/* Quick Info Bar */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 rounded-xl border border-border p-4 bg-card/50">
            <div className="flex items-center gap-3">
              <MapPin className="size-5 text-accent shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">근무지</p>
                <p className="text-sm font-medium text-foreground">서울 성수동 아뜰리에</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Briefcase className="size-5 text-accent shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">경력 사항</p>
                <p className="text-sm font-medium text-foreground">경력 3년 이상 (선임급)</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="size-5 text-accent shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">근무 형태</p>
                <p className="text-sm font-medium text-foreground">정규직 (수습 3개월)</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="size-5 text-accent shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">마감일</p>
                <p className="text-sm font-medium text-foreground">채용 시 마감</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="mt-12 space-y-14">
          {/* 1. 담당 업무 */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-medium text-foreground flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-accent/10 text-xs font-sans text-accent">01</span>
              주요 담당 업무 (Key Responsibilities)
            </h2>
            <ul className="grid gap-3 text-muted-foreground leading-relaxed pl-9">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-accent shrink-0 mt-0.5" />
                <span><strong className="text-foreground">시즌 컬렉션 라인업 기획:</strong> 브랜드 컨셉에 맞는 스타일 수량, 가격대, 원가율(COGS) 및 수율 목표 설정</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-accent shrink-0 mt-0.5" />
                <span><strong className="text-foreground">소재 및 원단 디벨롭:</strong> 오가닉 울, 리넨, 고품질 천연 섬유 소싱 파트너십 구축 및 품질 핸들링</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-accent shrink-0 mt-0.5" />
                <span><strong className="text-foreground">판매 및 재고 분석:</strong> 주차별/월별 판매 데이터 분석을 통한 리오더(Re-order) 및 반응 생산 수량 결정</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-accent shrink-0 mt-0.5" />
                <span><strong className="text-foreground">크로스 펑셔널 협업:</strong> 디자인팀, 생산봉제 장인, 브랜드 마케팅팀 간 스케줄 및 이슈 조율</span>
              </li>
            </ul>
          </section>

          {/* 2. 자격 요건 (핵심 요구사항) */}
          <section className="space-y-4 rounded-2xl border border-accent/20 bg-accent/5 p-6 lg:p-8">
            <h2 className="font-serif text-2xl font-medium text-foreground flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-accent text-xs font-sans text-accent-foreground">02</span>
              자격 요건 (Qualifications)
            </h2>
            <p className="text-sm text-muted-foreground">소담이 찾는 MD는 이러한 경험과 가치관을 가지고 계신 분입니다.</p>

            <div className="grid gap-4 mt-6 sm:grid-cols-2">
              <div className="rounded-xl bg-background p-5 border border-border">
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Sparkles className="size-4 text-accent" />
                  직무 경력 및 역량
                </h3>
                <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                  <li>패션/의류 기획 MD 경력 <strong className="text-foreground">3년 이상</strong></li>
                  <li>원단/소재(천연 소재)에 대한 깊은 이해도 보유자</li>
                  <li>엑셀/데이터 도구를 활용한 원가 및 매출 분석 능력</li>
                </ul>
              </div>

              <div className="rounded-xl bg-background p-5 border border-border">
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Sparkles className="size-4 text-accent" />
                  협업 및 태도
                </h3>
                <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                  <li>생산 공장 및 원단 업체와의 명확한 소통 능력</li>
                  <li>빠른 유행보다 본질적인 완성도를 지향하는 태도</li>
                  <li>능동적인 문제 해결력과 유연한 사고방식</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3. 우대 사항 */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-medium text-foreground flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-accent/10 text-xs font-sans text-accent">03</span>
              우대 사항 (Preferred Qualifications)
            </h2>
            <ul className="grid gap-3 text-muted-foreground leading-relaxed pl-9">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-muted-foreground shrink-0 mt-0.5" />
                <span>지속가능 패션(친환경 원단, 리사이클 섬유, 친환경 가공법) 기획 경험이 있으신 분</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-muted-foreground shrink-0 mt-0.5" />
                <span>자체 제작 브랜드 또는 럭셔리/컨템포러리 브랜드 MD 경험이 있으신 분</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-muted-foreground shrink-0 mt-0.5" />
                <span>원가 계산 및 이익율 개선 프로젝트 성공 경험이 있으신 분</span>
              </li>
            </ul>
          </section>

          {/* 4. 복리 후생 & 근무 환경 */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-medium text-foreground flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-accent/10 text-xs font-sans text-accent">04</span>
              복혜 및 근무 환경 (Benefits & Culture)
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="p-5 rounded-xl border border-border bg-card">
                <p className="font-medium text-foreground">유연한 근무제</p>
                <p className="mt-1 text-sm text-muted-foreground">자율 시차 출퇴근제 (8~10시 출근), 집중 근무 및 효율 중심 문화</p>
              </div>
              <div className="p-5 rounded-xl border border-border bg-card">
                <p className="font-medium text-foreground">자사 브랜드 지원</p>
                <p className="mt-1 text-sm text-muted-foreground">시즌별 자사 의류 포인트 지원 및 임직원 특별 할인 혜택 제공</p>
              </div>
              <div className="p-5 rounded-xl border border-border bg-card">
                <p className="font-medium text-foreground">자기 계발 및 리프레시</p>
                <p className="mt-1 text-sm text-muted-foreground">업무 관련 도서/교육비 지원 및 3년 근속 시 2주 리프레시 휴가</p>
              </div>
            </div>
          </section>

          {/* 5. 지원 절차 및 하단 버튼 */}
          <div className="rounded-2xl border border-border bg-card p-8 text-center space-y-6">
            <h3 className="font-serif text-2xl font-semibold text-foreground">
              소담의 여정에 함께하실 MD 분을 기다립니다
            </h3>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm">
              서류 전형 &rarr; 1차 직무 인터뷰 &rarr; 2차 컬처핏 인터뷰 &rarr; 최종 합격 및 처우 협의
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setIsApplyOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 shadow-md hover:shadow-lg"
              >
                <Send className="size-4" />
                MD 직무 지원하기
              </button>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                메인으로 돌아가기
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 지원하기 모달 */}
      {isApplyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-background p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => { setIsApplyOpen(false); setFormSubmitted(false); }}
              className="absolute top-4 right-4 rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="size-5" />
            </button>

            {formSubmitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground">지원서 제출이 완료되었습니다!</h3>
                <p className="text-sm text-muted-foreground">
                  소담 채용 담당자가 서류를 확인 후 입력해주신 연락처로 3일 이내에 연락드리겠습니다.
                </p>
                <button
                  type="button"
                  onClick={() => { setIsApplyOpen(false); setFormSubmitted(false); }}
                  className="mt-4 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground"
                >
                  확인
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground">MD 직무 지원서 작성</h3>
                  <p className="text-xs text-muted-foreground mt-1">기본 정보를 입력해주시면 담당자가 확인 후 연락드립니다.</p>
                </div>

                <div className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1">성함 *</label>
                    <input
                      type="text"
                      required
                      placeholder="홍길동"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">이메일 *</label>
                      <input
                        type="email"
                        required
                        placeholder="example@sodam.kr"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">연락처 *</label>
                      <input
                        type="tel"
                        required
                        placeholder="010-1234-5678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1">이력서 및 포트폴리오 링크</label>
                    <input
                      type="url"
                      placeholder="https://notion.so/... 또는 공유 링크"
                      value={formData.portfolio}
                      onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                      className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1">간단 자기소개 및 경력 요약</label>
                    <textarea
                      rows={3}
                      placeholder="주요 기획 경험이나 지원 동기를 적어주세요."
                      value={formData.memo}
                      onChange={(e) => setFormData({ ...formData, memo: e.target.value })}
                      className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    ></textarea>
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsApplyOpen(false)}
                    className="rounded-full border border-border px-5 py-2 text-xs font-medium text-muted-foreground hover:bg-secondary"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-primary px-6 py-2 text-xs font-medium text-primary-foreground hover:opacity-90"
                  >
                    지원서 제출하기
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
