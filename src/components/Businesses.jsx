import { useState } from 'react'
import { divisionMatches, divisions } from '../data/content'
import { Button, Section, SectionHead, ServiceIcon, TextLink, Wrap } from './ui'

export function Businesses({ onOpen }) {
  const [query, setQuery] = useState('')
  const visible = divisions.filter((division) =>
    divisionMatches(division, query.trim().toLowerCase()),
  )

  return (
    <Section id="business" className="businesses bg-white">
      <Wrap>
        <SectionHead
          eyebrow="TDCI business portfolio"
          title={'Expertise that\nmoves business forward.'}
        >
          Ten proposed business divisions, from maritime investor support and workforce services to
          enterprise technology, commercial expansion and responsible growth.
        </SectionHead>
        <div className="mb-5 flex items-end justify-between gap-5 max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-[15px]">
          <label className="flex w-full max-w-[560px] flex-col gap-1.5 text-[0.78rem] font-bold">
            Find a business service
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try EOR, maritime, training, procurement…"
              className="min-w-0 rounded-lg border border-[#cbd8e8] bg-white px-3 py-[11px] text-[0.9rem] font-normal text-navy"
            />
          </label>
          <p className="text-[0.81rem] whitespace-nowrap max-[650px]:whitespace-normal" aria-live="polite">
            {visible.length} of 10 proposed divisions
          </p>
        </div>
        <div className="grid grid-cols-2 gap-[15px] max-[650px]:grid-cols-1">
          {visible.length === 0 ? (
            <p className="col-span-full px-[30px] py-[30px] text-center">
              No matching business lines. Try another search.
            </p>
          ) : (
            visible.map((division) => (
              <article
                key={division.key}
                className="flex gap-[15px] rounded-xl border border-line bg-light p-[23px] transition hover:border-[#9cb6d8] hover:shadow-[0_7px_22px_#0b2d5b10] max-[650px]:p-[17px]"
              >
                <ServiceIcon name={division.icon} surface="plain" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="mb-1.5 text-[0.66rem] font-[750] tracking-[0.08em] text-[#52647c] uppercase">
                    Proposed division {String(division.num).padStart(2, '0')}
                  </div>
                  <h3 className="mb-2 text-[1.2rem] tracking-[-0.025em]">{division.title}</h3>
                  <p className="mb-[13px] text-[0.86rem]">{division.items.slice(0, 3).join(' · ')}</p>
                  <TextLink onClick={(event) => onOpen(division.key, event.currentTarget)}>
                    Explore business line
                  </TextLink>
                </div>
              </article>
            ))
          )}
        </div>
        <div className="mt-[25px] flex items-center justify-between gap-6 rounded-[14px] bg-navy p-7 max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-[15px]">
          <div>
            <h3 className="mb-2 text-[1.5rem] text-white">One partner. Multiple pathways to value.</h3>
            <p className="max-w-[750px] text-[0.88rem] text-[#d7e6f7]">
              Discuss a proposed combination of advisory, technology and managed services. Regulated
              services require appropriate licensing, approvals and qualified partners.
            </p>
          </div>
          <Button href="#contact" className="shrink-0">
            Discuss a partnership
          </Button>
        </div>
      </Wrap>
    </Section>
  )
}
