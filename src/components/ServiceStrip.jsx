import { serviceStrip } from '../data/content'
import { Icon } from './Icons'
import { Wrap } from './ui'

export function ServiceStrip() {
  return (
    <section aria-label="Service solutions" className="border-b border-line bg-white">
      <Wrap className="grid min-h-[108px] grid-cols-[148px_repeat(6,minmax(0,1fr))] items-stretch max-[850px]:min-h-0 max-[850px]:grid-cols-3 max-[850px]:py-2 max-[850px]:pb-4 max-[520px]:grid-cols-2">
        <div className="flex items-center py-4 pr-3.5 pl-0 text-[0.72rem] leading-[1.45] font-[750] tracking-[0.12em] text-grey uppercase max-[850px]:col-span-full max-[850px]:px-0 max-[850px]:pt-3 max-[850px]:pb-1">
          Service
          <br />
          solutions.
        </div>
        {serviceStrip.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="group flex min-w-0 flex-col items-start justify-start gap-2.5 border-l border-line px-4 py-[18px] max-[850px]:nth-[3n+2]:border-l-0 max-[850px]:nth-[3n+2]:pl-0 max-[520px]:border-l-0 max-[520px]:pl-0 max-[520px]:odd:pr-2.5"
          >
            <span className={`inline-flex ${item.color}`}>
              <Icon name={item.icon} className="size-[22px]" strokeWidth={1.6} />
            </span>
            <b className="text-[0.92rem] leading-[1.25] font-bold tracking-[-0.02em] group-hover:text-[#096ac2]">
              {item.label.split('\n').map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </b>
          </a>
        ))}
      </Wrap>
    </section>
  )
}
