import { Icon } from './Icons'
import { ServiceStrip } from './ServiceStrip'
import { Eyebrow, Wrap } from './ui'

export function Hero() {
  return (
    <section
      id="home"
      className="hero relative flex min-h-[calc(100svh-83px)] flex-col overflow-hidden bg-[radial-gradient(ellipse_at_center,#1d467e_0,#0b2d5b_43%,#071d3a_100%)] text-white before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(#7dbbff28_1px,transparent_1px),linear-gradient(90deg,#7dbbff28_1px,transparent_1px)] before:opacity-[0.12] before:[background-size:52px_52px] max-[950px]:min-h-[calc(100svh-71px)]"
    >
      <Wrap className="relative z-[1] flex flex-1 flex-col items-center justify-center pt-[110px] pb-24 max-[850px]:pt-[88px] max-[850px]:pb-[38px] max-[520px]:pt-[72px]">
        <div className="relative z-[2] mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">
          <Eyebrow onDark className="justify-center">
            THEOS DOULOS CONTINUUM INC.
          </Eyebrow>
          <h1 className="mt-[25px] mb-[23px] w-full text-white max-[850px]:text-[clamp(3rem,7.6vw,4.8rem)] max-[520px]:text-[clamp(2.65rem,11vw,3.7rem)]">
            <span className="block">
              Serving <span className="text-gold">purpose</span>.
            </span>
            <span className="block">
              Unlocking <span className="text-gold">human potential</span>.
            </span>
            <span className="block">
              Creating <span className="text-gold">lasting impact</span>.
            </span>
          </h1>
          <p className="w-full max-w-[570px] text-[1.1rem] leading-[1.8] text-[#c6d7eb] max-[520px]:text-base">
            We bring people, processes and intelligent technology together to turn organizational
            complexity into clarity, alignment and shared success.
          </p>
        </div>
        <div className="relative z-[2] mt-[34px] flex justify-center">
          <a
            href="#services"
            aria-label="Explore service solutions"
            className="group inline-flex size-[50px] items-center justify-center rounded-full bg-transparent text-navy transition duration-150 hover:bg-[#111]/50"
          >
            <Icon
              name="chevronsDown"
              className="caret-bounce size-[22px] shrink-0 text-white"
              strokeWidth={2}
            />
          </a>
        </div>
      </Wrap>
      <ServiceStrip className="relative z-[1] mt-5 w-full" />
    </section>
  )
}
