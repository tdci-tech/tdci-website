import { Icon } from './Icons'
import { HeroArt } from './HeroArt'
import { Button, Eyebrow, Wrap } from './ui'

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_76%_40%,#1d467e_0,#0b2d5b_43%,#071d3a_100%)] text-white before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(#7dbbff28_1px,transparent_1px),linear-gradient(90deg,#7dbbff28_1px,transparent_1px)] before:opacity-[0.12] before:[background-size:52px_52px] before:[mask-image:linear-gradient(90deg,transparent,#000)]"
    >
      <Wrap className="relative z-[1] grid min-h-[625px] grid-cols-2 items-center gap-[26px] py-[78px] pb-24 max-[1100px]:min-h-[570px] max-[850px]:min-h-0 max-[850px]:grid-cols-1 max-[850px]:gap-4 max-[850px]:pt-16 max-[850px]:pb-[38px] max-[520px]:pt-12">
        <div className="relative z-[2]">
          <Eyebrow onDark>People · Strategy · Intelligence</Eyebrow>
          <h1 className="mt-[25px] mb-[23px] max-w-[720px] text-white max-[850px]:text-[clamp(3rem,7.6vw,4.8rem)] max-[520px]:text-[clamp(2.65rem,11vw,3.7rem)]">
            Bridging business strategy and <span className="block text-[#f0cd66]">human potential.</span>
          </h1>
          <p className="max-w-[570px] text-[1.1rem] leading-[1.8] text-[#c6d7eb] max-[850px]:max-w-[650px] max-[520px]:text-base">
            We bring people, processes and intelligent technology together to turn organizational
            complexity into clarity, alignment and shared success.
          </p>
          <div className="mt-[34px] flex flex-wrap gap-3">
            <Button href="#services" className="max-[520px]:w-full">
              Explore service solutions
              <Icon name="arrow" className="size-[18px] shrink-0" />
            </Button>
            <Button href="#business" variant="outline" className="max-[520px]:w-full">
              Explore business lines
              <Icon name="arrow" className="size-[18px] shrink-0" />
            </Button>
          </div>
          <div className="mt-9 flex items-center gap-[11px] text-[0.78rem] text-[#b7cce4] before:inline-block before:size-[7px] before:shrink-0 before:rounded-full before:bg-gold before:shadow-[0_0_15px_var(--color-gold)] max-[850px]:mt-6">
            Rooted in service. Designed for lasting impact.
          </div>
        </div>
        <HeroArt />
      </Wrap>
    </section>
  )
}
