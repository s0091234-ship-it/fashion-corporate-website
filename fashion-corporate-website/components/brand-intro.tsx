const STATS = [
  { value: '2014', label: '설립 연도' },
  { value: '38', label: '전국 매장 수' },
  { value: '72%', label: '친환경 소재 비중' },
  { value: '1.2M', label: '누적 고객 수' },
]

export function BrandIntro() {
  return (
    <section id="brand" className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              About SODAM
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="font-serif text-3xl leading-snug tracking-tight text-foreground text-pretty sm:text-4xl">
              우리는 옷을 &lsquo;물건&rsquo;이 아니라 함께 나이 드는 &lsquo;동반자&rsquo;로
              생각합니다. 빠르게 소비되고 버려지는 옷 대신, 오래 입을수록
              사람을 닮아가는 옷을 만듭니다.
            </p>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
              소담은 &lsquo;조금 소박하면서도 넉넉하다&rsquo;는 우리말에서
              시작되었습니다. 화려함보다 본질에 집중하며, 좋은 원단과 정확한
              봉제, 그리고 사람을 배려하는 실루엣으로 매일의 삶에 조용한 품격을
              더합니다.
            </p>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-y-10 border-t border-border pt-12 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="font-serif text-4xl text-foreground lg:text-5xl">
                {s.value}
              </dt>
              <dd className="mt-2 text-sm tracking-wide text-muted-foreground">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
