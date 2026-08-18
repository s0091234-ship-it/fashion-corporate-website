import { ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'

const ROLES = [
  { title: '패션 & 소재 개발 MD', team: 'Sourcing & MD', type: '정규직 (채용중)', isHighlight: true, href: '/careers' },
  { title: '패션 디자이너', team: 'Design', type: '정규직', isHighlight: false, href: '/careers' },
  { title: '리테일 매니저', team: 'Retail', type: '정규직', isHighlight: false, href: '/careers' },
  { title: '브랜드 마케터', team: 'Marketing', type: '경력', isHighlight: false, href: '/careers' },
]

export function Careers() {
  return (
    <section id="careers" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm uppercase tracking-[0.3em] text-accent font-medium">
              Careers
            </p>
            <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-foreground text-balance sm:text-5xl">
              오래 남을 옷을
              <br />
              함께 만들 사람
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              소담은 빠르게 성장하기보다 단단하게 나아가는 팀을 지향합니다.
              원단 소싱과 브랜드 라인업을 이끌어갈 MD 및 직무별 인재를 기다립니다.
            </p>

            <div className="mt-8">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-6 py-3 text-sm font-medium text-accent hover:bg-accent/20 transition-colors"
              >
                <Sparkles className="size-4" />
                MD 채용 자격 요건 상세보기
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul>
              {ROLES.map((role) => (
                <li key={role.title}>
                  <Link
                    href={role.href}
                    className={`group flex items-center justify-between gap-4 border-t border-border py-6 last:border-b transition-colors px-3 ${
                      role.isHighlight ? 'bg-accent/5 rounded-lg border-accent/20' : ''
                    }`}
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                      <span className="text-lg text-foreground transition-colors group-hover:text-accent font-medium flex items-center gap-2">
                        {role.title}
                        {role.isHighlight && (
                          <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">
                            추천
                          </span>
                        )}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {role.team} · {role.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-accent">
                      <span className="hidden sm:inline text-xs">자격 요건 보기</span>
                      <ArrowRight className="size-5 shrink-0 transition-all group-hover:translate-x-1" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

