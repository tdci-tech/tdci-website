import { offers } from '../data/content'
import { Icon } from './Icons'
import { Button, Section, SectionHead, ServiceIcon, Wrap } from './ui'

export function Services() {
  return (
    <Section id="services" className="services bg-white">
      <Wrap>
        <SectionHead
          eyebrow="Client service solutions"
          title={'Six solutions.\nOne accountable partner.'}
        >
          A summary of how TDCI proposes to serve clients, drawn from the ten business divisions.
          Each path can stand alone or connect with the others.
        </SectionHead>
        <div className="grid grid-cols-3 gap-[17px] max-[850px]:grid-cols-2 max-[520px]:grid-cols-1">
          {offers.map((offer) => (
            <article
              key={offer.id}
              id={offer.id}
              className="flex min-h-full flex-col rounded-xl border border-line bg-light p-6 transition duration-200 hover:border-[#9db9dc] hover:shadow-[0_12px_32px_#0b2d5b0b]"
            >
              <ServiceIcon name={offer.icon} className="mb-5" />
              <div className="mb-2.5 text-[0.66rem] font-[750] tracking-[0.08em] text-[#52647c] uppercase">
                {offer.meta}
              </div>
              <h3 className="mb-[9px] text-[1.2rem] tracking-[-0.025em]">{offer.title}</h3>
              <p className="mb-[17px] text-[0.88rem] leading-relaxed">{offer.summary}</p>
              <ul className="mb-4 list-none p-0">
                {offer.points.map((point) => (
                  <li
                    key={point}
                    className="relative mb-[7px] pl-3.5 text-[0.84rem] leading-normal text-[#52657d] before:absolute before:top-[0.55em] before:left-0 before:size-[5px] before:rounded-full before:bg-gold"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <p className="text-[0.84rem] leading-normal text-navy">
                <span className="mb-[3px] block text-[0.66rem] font-[750] tracking-[0.08em] text-[#52647c] uppercase">
                  Serves
                </span>
                {offer.serves}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-[22px] flex items-center justify-between gap-6 rounded-[14px] bg-navy p-7 max-[850px]:flex-col max-[850px]:items-stretch">
          <div>
            <h3 className="mb-2 text-[1.5rem] text-white">Scope one solution, or combine several.</h3>
            <p className="max-w-[720px] text-[0.9rem] text-[#d7e6f7]">
              Advisory, managed services and intelligent systems can be shaped around a single
              priority or a connected program. Regulated services require appropriate licensing,
              approvals and qualified partners.
            </p>
          </div>
          <Button href="#contact" className="shrink-0">
            Let's Connect
            <Icon name="arrow" className="size-[18px] shrink-0" />
          </Button>
        </div>
      </Wrap>
    </Section>
  )
}
