import { pillars } from '../data/content'
import { Icon } from './Icons'
import { Section, SectionHead, Wrap } from './ui'

export function Approach() {
  return (
    <Section id="approach" className="approach bg-light">
      <Wrap>
        <SectionHead eyebrow="The TDCI operating framework" title={'Four pillars.\nOne direction.'}>
          Our connected practices move organizations from purpose to unified performance —
          clarifying direction, understanding the system, aligning people and unifying work.
        </SectionHead>
        <div className="grid grid-cols-4 gap-4 max-[850px]:grid-cols-2 max-[520px]:grid-cols-1">
          {pillars.map((pillar) => (
            <article
              key={pillar.letter}
              className="relative min-h-[265px] overflow-hidden rounded-xl border border-line bg-white p-[26px] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-(--accent) max-[1100px]:p-5 max-[520px]:min-h-0"
              style={{
                '--accent': pillar.accent,
                '--accent-text': pillar.accentText ?? pillar.accent,
              }}
            >
              <div className="mb-8 flex items-center justify-between max-[520px]:mb-5">
                <span className="text-[3rem] leading-none font-extrabold tracking-[-0.08em] text-(--accent-text)">
                  {pillar.letter}
                </span>
                <span className="text-[0.71rem] font-bold tracking-[0.12em] text-[#708099]">
                  {pillar.num} / PILLAR
                </span>
              </div>
              <h3 className="mb-3">{pillar.title}</h3>
              <p className="text-[0.9rem] leading-[1.65]">{pillar.body}</p>
              <div className="mt-3.5 text-[0.79rem] font-[650] text-navy">{pillar.mini}</div>
            </article>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 rounded-lg bg-[#e8eff9] px-[19px] py-[19px] text-center text-[0.88rem] font-[650] text-navy max-[520px]:gap-2 max-[520px]:text-[0.76rem]">
          Clarity
          <i className="inline-block size-[7px] shrink-0 rounded-full bg-gold" />
          Alignment
          <i className="inline-block size-[7px] shrink-0 rounded-full bg-gold" />
          Collaboration
          <Icon name="arrow" className="size-[18px] shrink-0" />
          Collective impact
        </div>
      </Wrap>
    </Section>
  )
}
