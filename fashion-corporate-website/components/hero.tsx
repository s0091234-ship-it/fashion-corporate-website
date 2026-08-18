import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-10 px-6 pb-16 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-24">
        <div className="lg:col-span-6">
          <p className="mb-6 text-sm uppercase tracking-[0.35em] text-muted-foreground">
            Since 2014 · Seoul
          </p>
          <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl">
            시간이 지나도
            <br />
            <span className="text-accent">곁에 남는</span> 옷
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
            소담(SODAM)은 유행을 좇지 않습니다. 정직한 소재와 오랜 손끝의
            기술로, 매일 입고 싶은 단단한 일상복을 짓습니다.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#collections"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground transition-opacity hover:opacity-90"
            >
              컬렉션 보기
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#brand"
              className="inline-flex items-center gap-2 border-b border-foreground/40 pb-1 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              브랜드 이야기
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
            <Image
              src="/hero-editorial.png"
              alt="베이지 울 코트를 입은 모델의 에디토리얼 화보"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
