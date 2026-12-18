import { Eyebrow, Quote, Section, Wrap } from './ui'

const details = [
  {
    summary: 'The meaning behind Theos Doulos Continuum',
    body: (
      <>
        <strong>Theos:</strong> Our founding faith anchors our moral compass.{' '}
        <strong>Doulos:</strong> We serve with humility, stewardship and respect.{' '}
        <strong>Continuum:</strong> Our commitment to creating value, empowering people and
        nurturing relationships is continuous.
      </>
    ),
  },
  {
    summary: 'Our core values in action',
    body: (
      <>
        We act with honesty and dependability, value diverse perspectives, share knowledge across
        teams, and embrace creative problem-solving to continually improve.
      </>
    ),
  },
]

const vision = [
  {
    eyebrow: 'Vision 2032',
    title: 'A preferred partner in the Philippines and beyond.',
    body: 'We envision bridging business strategies and human potential, empowering individuals as co-owners of organizational success.',
  },
  {
    eyebrow: 'Our mission',
    title: 'Turning complexity into clarity.',
    body: 'We decode fragmented organizational dynamics by providing a clear imaging of business success, turning ambiguity into insight and silos into synergy aligned with a shared vision.',
  },
]

export function About() {
  return (
    <Section id="about" className="about bg-white">
      <Wrap className="grid grid-cols-[1.05fr_0.95fr] items-stretch gap-[72px] max-[1100px]:gap-9 max-[850px]:grid-cols-1 max-[850px]:gap-8">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-5 mb-6 max-[520px]:text-[2.35rem]">
            Serving purpose.
            <br />
            Creating lasting impact.
          </h2>
          <p className="max-w-[620px] text-[1.06rem]">
            At Theos Doulos Continuum Inc., we believe organizational success becomes more
            meaningful when every individual understands their significance and contributes to a
            shared vision.
          </p>
          <Quote>Empowering people to become co-owners of organizational success.</Quote>
          {details.map((item) => (
            <details key={item.summary} className="border-t border-line py-3.5">
              <summary className="text-[0.88rem] font-bold">{item.summary}</summary>
              <p className="pt-3 text-[0.9rem]">{item.body}</p>
            </details>
          ))}
        </div>
        <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-line bg-light p-9 max-[520px]:p-[26px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -right-[5px] text-[clamp(6rem,14vw,12rem)] leading-none font-extrabold tracking-[-0.08em] text-[#e4edf8]"
          >
            2032
          </div>
          <div className="relative">
            {vision.map((item, index) => (
              <div key={item.eyebrow}>
                {index > 0 ? <hr className="my-[26px] w-full border-0 border-t border-[#cddaea]" /> : null}
                <Eyebrow className="mb-[23px]">{item.eyebrow}</Eyebrow>
                <h3 className="mb-[15px] max-w-[400px] text-[1.9rem]">{item.title}</h3>
                <p className="leading-[1.7] text-[#52657d]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Wrap>
    </Section>
  )
}
