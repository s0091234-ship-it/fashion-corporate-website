import Image from 'next/image'

const VALUES = [
  {
    no: '01',
    title: '정직한 소재',
    body: '검증된 산지에서 온 천연 원단만을 사용합니다. 원사 단계부터 이력을 추적해 품질과 안전을 보장합니다.',
  },
  {
    no: '02',
    title: '손끝의 기술',
    body: '20년 이상 경력의 봉제 장인들과 함께합니다. 기계가 대신할 수 없는 마감의 완성도를 지킵니다.',
  },
  {
    no: '03',
    title: '사람의 실루엣',
    body: '수천 명의 체형 데이터를 바탕으로, 누구에게나 편안하면서 단정한 핏을 설계합니다.',
  },
]

export function Craft() {
  return (
    <section id="craft" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm lg:sticky lg:top-24 lg:self-start">
          <Image
            src="/atelier-craft.png"
            alt="아뜰리에에서 원단을 손질하는 장인의 손"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">
            Our Philosophy
          </p>
          <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-foreground text-balance sm:text-5xl">
            잘 만든 옷은 결국,
            <br />
            <span className="text-accent">시간이 증명합니다</span>
          </h2>

          <div className="mt-12 flex flex-col">
            {VALUES.map((v) => (
              <div
                key={v.no}
                className="flex gap-6 border-t border-border py-8 last:border-b"
              >
                <span className="font-serif text-lg text-accent">{v.no}</span>
                <div>
                  <h3 className="text-lg text-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
