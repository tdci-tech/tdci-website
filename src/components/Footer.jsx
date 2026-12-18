import { Brand, Wrap } from './ui'

const linkClass =
  'my-2 block border-0 bg-transparent p-0 text-left text-[0.83rem] text-[#b4c7dd] hover:text-white'

export function Footer({ onBrand }) {
  return (
    <footer className="bg-deep px-0 pt-[52px] pb-[23px] text-[#e6f0fe]">
      <Wrap>
        <div className="grid grid-cols-[1.3fr_0.65fr_0.65fr_1fr] gap-8 max-[850px]:grid-cols-2 max-[520px]:gap-x-[18px] max-[520px]:gap-y-[26px]">
          <div className="max-[520px]:col-span-2">
            <Brand light />
            <p className="mt-4 max-w-[330px] text-[0.86rem] text-[#a7bad1]">
              Serving purpose. Unlocking human potential. Creating lasting impact.
            </p>
          </div>
          <div>
            <h4 className="mb-3.5 text-[0.87rem] font-bold">Company</h4>
            <a className={linkClass} href="#about">
              About TDCI
            </a>
            <a className={linkClass} href="#approach">
              Our framework
            </a>
            <a className={linkClass} href="#impact">
              Social impact
            </a>
          </div>
          <div>
            <h4 className="mb-3.5 text-[0.87rem] font-bold">Solutions</h4>
            <a className={linkClass} href="#services">
              Service solutions
            </a>
            <a className={linkClass} href="#business">
              Business lines
            </a>
          </div>
          <div>
            <h4 className="mb-3.5 text-[0.87rem] font-bold">Connect</h4>
            <a className={linkClass} href="#contact">
              Partnership inquiries
            </a>
            <button type="button" className={linkClass} onClick={(event) => onBrand(event.currentTarget)}>
              Brand guidelines
            </button>
            <p className="mt-[9px] text-[0.73rem] text-[#a7bad1]">Design concept · For review</p>
          </div>
        </div>
        <div className="mt-[38px] flex items-center justify-between gap-3 border-t border-white/10 pt-[17px] text-[0.73rem] text-[#a1b4cc] max-[520px]:flex-col max-[520px]:items-start">
          <span>© 2026 Theos Doulos Continuum Inc. · Website concept</span>
          <span>Translate · Decode · Connect · Integrate</span>
        </div>
      </Wrap>
    </footer>
  )
}
