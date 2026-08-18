import Link from 'next/link'

const COLUMNS = [
  {
    heading: '브랜드',
    links: [
      { name: '브랜드 이야기', href: '/#brand' },
      { name: '철학', href: '/#craft' },
      { name: '컬렉션', href: '/#collections' },
      { name: '지속가능성', href: '/#sustainability' },
    ],
  },
  {
    heading: '고객지원',
    links: [
      { name: '매장 안내', href: '/#contact' },
      { name: '리페어 서비스', href: '/#contact' },
      { name: '자주 묻는 질문', href: '/#contact' },
      { name: '문의하기', href: '/#contact' },
    ],
  },
  {
    heading: '함께하기',
    links: [
      { name: '채용', href: '/careers' },
      { name: '입점 문의', href: '/partners' },
      { name: '언론 보도', href: '/#contact' },
      { name: '뉴스레터', href: '/#contact' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="font-serif text-3xl font-semibold tracking-tight">
              SODAM<span className="text-accent">.</span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
              시간이 지나도 곁에 남는 옷. 소담이 짓는 정직한 일상의 품격.
            </p>
            <a
              href="mailto:hello@sodam.co.kr"
              className="mt-8 inline-block border-b border-primary-foreground/40 pb-1 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              hello@sodam.co.kr
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm tracking-wide text-primary-foreground/50 font-medium">
                  {col.heading}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-primary-foreground/15 pt-8 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SODAM Atelier Inc. All rights reserved.</p>
          <p>서울특별시 성동구 성수동 · 사업자등록번호 000-00-00000</p>
        </div>
      </div>
    </footer>
  )
}

