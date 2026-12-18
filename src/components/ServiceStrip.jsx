import { serviceStrip } from '../data/content'
import { Icon } from './Icons'

export function ServiceStrip({ className = '' }) {
  return (
    <nav
      aria-label="Service solutions"
      className={`service-strip grid min-h-[108px] grid-cols-6 items-stretch max-[850px]:min-h-0 max-[850px]:grid-cols-[repeat(6,minmax(168px,1fr))] max-[850px]:overflow-x-auto max-[850px]:overscroll-x-contain ${className}`}
    >
      <p className="col-span-full px-4 py-6 text-center text-[0.72rem] font-[750] tracking-[0.12em] text-[#b7cce4] uppercase max-[850px]:sticky max-[850px]:left-0 max-[850px]:w-screen">
        Service solutions
      </p>
      {serviceStrip.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="group flex min-w-0 flex-col items-start justify-start gap-2.5 border-l border-white/20 bg-[#082548] px-4 py-[18px] text-white nth-[2]:border-l-0 max-[850px]:min-w-[168px]"
        >
          <span className={`inline-flex ${item.color}`}>
            <Icon name={item.icon} className="size-[22px]" strokeWidth={1.6} />
          </span>
          <b className="text-[0.92rem] leading-[1.25] font-bold tracking-[-0.02em] group-hover:text-gold">
            {item.label.split('\n').map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </b>
        </a>
      ))}
    </nav>
  )
}
