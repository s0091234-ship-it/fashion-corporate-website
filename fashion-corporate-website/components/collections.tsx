import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const LINES = [
  {
    name: 'SODAM Daily',
    desc: '매일 손이 가는 기본. 반복해서 입어도 무너지지 않는 데일리 라인.',
    image: '/look-01.png',
    tag: '베이직',
  },
  {
    name: 'SODAM Studio',
    desc: '도시의 하루를 위한 구조적인 실루엣. 격식과 편안함의 균형.',
    image: '/look-02.png',
    tag: '컨템포러리',
  },
  {
    name: 'SODAM Atelier',
    desc: '장인의 손으로 완성하는 한정 컬렉션. 소재와 마감의 정점.',
    image: '/flagship-store.png',
    tag: '리미티드',
  },
]

export function Collections() {
  return (
    <section id="collections" className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              Collections
            </p>
            <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-foreground text-balance sm:text-5xl">
              세 개의 결, 하나의 태도
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            소담의 옷은 상황에 따라 세 갈래로 나뉘지만, 좋은 소재와 정직한
            제작이라는 하나의 기준을 공유합니다.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {LINES.map((line) => (
            <article key={line.name} className="group">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm">
                <Image
                  src={line.image || '/placeholder.svg'}
                  alt={`${line.name} 컬렉션 이미지`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs tracking-wide text-foreground">
                  {line.tag}
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl text-foreground">
                    {line.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {line.desc}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
