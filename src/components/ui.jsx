import { BrandMark, Icon } from './Icons'

const variants = {
  primary:
    'border-transparent bg-gold text-navy shadow-[0_9px_24px_#00000015] hover:bg-[#e7c55a]',
  dark: 'border-transparent bg-navy text-white hover:bg-[#173e72]',
  outline: 'border-white/35 bg-white/[0.03] text-white hover:bg-white/10',
  light: 'border-[#c7d6e9] bg-white text-navy hover:bg-ice',
}

export function Button({ href, variant = 'primary', className = '', children, ...props }) {
  const classes = `inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg border px-[22px] py-3.5 text-[0.92rem] leading-snug font-bold transition duration-150 hover:-translate-y-0.5 ${variants[variant]} ${className}`
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export function TextLink({ children, className = '', icon = true, ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-[7px] self-start border-0 bg-transparent p-0 text-left text-[0.83rem] font-[750] text-navy hover:text-[#096ac2] ${className}`}
      {...props}
    >
      {children}
      {icon ? <Icon name="arrow" className="size-[18px] shrink-0" /> : null}
    </button>
  )
}

export function Eyebrow({ children, onDark = false, className = '' }) {
  return (
    <div
      className={`flex items-center gap-[11px] text-[0.73rem] font-[750] tracking-[0.18em] uppercase before:block before:h-0.5 before:w-[27px] before:shrink-0 before:bg-gold ${onDark ? 'text-[#b8d7ff]' : 'text-navy'} ${className}`}
    >
      {children}
    </div>
  )
}

export function Wrap({ className = '', children }) {
  return (
    <div
      className={`mx-auto w-[min(calc(100%-72px),1260px)] max-[1100px]:w-[calc(100%-54px)] max-[520px]:w-[calc(100%-36px)] ${className}`}
    >
      {children}
    </div>
  )
}

export function Section({ id, className = '', children, label }) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`py-[106px] max-[1100px]:py-[78px] max-[520px]:py-[59px] ${className}`}
    >
      {children}
    </section>
  )
}

export function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="mb-12 flex items-end justify-between gap-[45px] max-[850px]:mb-[30px] max-[850px]:block">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-[17px] max-w-[730px] max-[520px]:text-[2.35rem]">
          {title.split('\n').map((line, index) => (
            <span key={line}>
              {index > 0 ? <br /> : null}
              {line}
            </span>
          ))}
        </h2>
      </div>
      <p className="max-w-[380px] text-[1.02rem] max-[850px]:mt-[17px] max-[850px]:max-w-[600px]">
        {children}
      </p>
    </div>
  )
}

export function Quote({ children }) {
  return (
    <div className="my-[30px] border-l-[3px] border-gold py-[18px] pl-5 text-[1.15rem] leading-relaxed font-[650] text-navy">
      {children}
    </div>
  )
}

export function Brand({ light = false }) {
  return (
    <a href="#home" aria-label="TDCI homepage" className="flex shrink-0 items-center gap-2.5">
      <BrandMark className="size-[49px] shrink-0 max-[520px]:size-[42px]" />
      <span>
        <span
          className={`block text-[1.66rem] leading-none font-[820] tracking-[-0.055em] whitespace-nowrap max-[520px]:text-[1.5rem] ${light ? 'text-white' : ''}`}
        >
          TDCI<span className="text-gold">.</span>
        </span>
        <span
          className={`mt-[5px] block max-w-[170px] text-[0.57rem] leading-tight font-[650] tracking-[0.08em] max-[520px]:text-[0.52rem] ${light ? 'text-[#b6c9e2]' : ''}`}
        >
          THEOS DOULOS CONTINUUM INC.
        </span>
      </span>
    </a>
  )
}

export function ServiceIcon({ name, className = '', surface = 'ice' }) {
  const surfaceClass = surface === 'plain' ? 'border border-line bg-white' : 'bg-ice'
  return (
    <span
      className={`inline-flex size-[42px] shrink-0 items-center justify-center rounded-[9px] text-navy ${surfaceClass} ${className}`}
    >
      <Icon name={name} className="size-[23px]" strokeWidth={1.6} />
    </span>
  )
}
