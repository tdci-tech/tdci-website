import { impactCards } from '../data/content'
import { Icon } from './Icons'
import { Eyebrow, Section, Wrap } from './ui'

export function Impact() {
  return (
    <Section
      id="impact"
      className="impact relative overflow-hidden bg-navy text-white after:pointer-events-none after:absolute after:-top-[220px] after:-right-[210px] after:size-[650px] after:rounded-full after:border after:border-white/7 after:shadow-[0_0_0_65px_#ffffff05,0_0_0_130px_#ffffff03]"
    >
      <Wrap className="relative z-[1] grid grid-cols-2 items-center gap-[68px] max-[1100px]:gap-9 max-[850px]:grid-cols-1 max-[850px]:gap-8">
        <div>
          <Eyebrow onDark>Beyond business</Eyebrow>
          <h2 className="mt-[18px] mb-[21px] max-w-[590px] text-white">
            Success that creates opportunities for others.
          </h2>
          <p className="max-w-[550px] text-[1.04rem] text-[#c8d8eb]">
            The TDC Foundation's Transcend vision extends our commitment to human empowerment,
            education, livelihood and community development.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 max-[520px]:gap-2">
          {impactCards.map((card) => (
            <article
              key={card.title}
              className="min-h-[140px] rounded-xl border border-white/16 bg-white/[0.03] p-[22px] max-[520px]:min-h-[130px] max-[520px]:p-[15px]"
            >
              <Icon name={card.icon} className="mb-3 size-[29px] text-[#f1ce64]" strokeWidth={1.6} />
              <h3 className="text-[1.08rem] tracking-[-0.02em] text-white">{card.title}</h3>
              <p className="mt-1.5 text-[0.81rem] leading-snug text-[#c8d8eb] max-[520px]:text-[0.76rem]">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </Wrap>
    </Section>
  )
}
