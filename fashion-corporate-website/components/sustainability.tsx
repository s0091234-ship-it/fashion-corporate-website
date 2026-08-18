import Image from 'next/image'

const POINTS = [
  '2030년까지 전 제품 친환경 소재 100% 전환',
  '자투리 원단 업사이클링 프로그램 운영',
  '포장재 전면 무플라스틱, 재생지 사용',
  '오래 입도록, 무상 리페어 서비스 제공',
]

export function Sustainability() {
  return (
    <section id="sustainability" className="relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[360px] lg:min-h-[640px]">
          <Image
            src="/sustainability-fabric.png"
            alt="자연 소재의 리넨과 울 원단"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col justify-center bg-primary px-6 py-20 text-primary-foreground lg:px-16 lg:py-28">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/60">
            Sustainability
          </p>
          <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
            덜 만들고,
            <br />
            <span className="text-accent">더 오래 입도록</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-primary-foreground/70">
            패션은 지구에 큰 흔적을 남깁니다. 소담은 만드는 순간부터
            버려지는 순간까지, 옷의 여정 전체에서 책임을 다합니다.
          </p>

          <ul className="mt-10 flex flex-col gap-4">
            {POINTS.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 border-t border-primary-foreground/15 pt-4 text-sm leading-relaxed text-primary-foreground/90"
              >
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
