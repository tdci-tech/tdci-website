import {
  brandColors,
  brandRows,
  divisions,
  impactPoints,
} from '../data/content'
import { Icon } from './Icons'
import { Button, TextLink } from './ui'

export function DetailDialog({ ref, view, onClose, onDiscuss, onBack }) {
  const division = view?.kind === 'profile' ? divisions.find((item) => item.key === view.key) : null
  const title =
    view?.kind === 'brand'
      ? 'TDCI brand guidelines'
      : view?.kind === 'impact'
        ? 'TDC Foundation & Transcend'
        : division?.title ?? 'Details'

  function requestClose() {
    if (ref?.current?.open) ref.current.close()
    else onClose()
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialogtitle"
      className="m-auto w-[min(800px,calc(100vw-32px))] max-h-[90vh] overflow-y-auto rounded-2xl border border-line bg-white p-0 text-navy shadow-[0_24px_80px_#001a4255] backdrop:bg-[#06172ab5] backdrop:backdrop-blur-[3px]"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose()
      }}
    >
      <div className="sticky top-0 z-[2] flex items-center justify-between gap-[15px] border-b border-line bg-white px-7 py-6 max-[520px]:px-[19px] max-[520px]:py-[19px]">
        <h3 id="dialogtitle" className="text-[1.5rem]">
          {title}
        </h3>
        <button
          type="button"
          className="size-9 shrink-0 rounded-md border border-line bg-white text-[1.4rem] leading-none text-navy"
          aria-label="Close dialog"
          onClick={requestClose}
        >
          ×
        </button>
      </div>
      <div className="px-7 py-[26px] text-[1rem] max-[520px]:px-[19px] max-[520px]:py-[19px] [&_p]:mb-[18px]">
        {view?.kind === 'brand' ? <BrandBody /> : null}
        {view?.kind === 'impact' ? <ImpactBody onDiscuss={onDiscuss} /> : null}
        {division ? (
          <ProfileBody division={division} history={view.history} onDiscuss={onDiscuss} onBack={onBack} />
        ) : null}
      </div>
    </dialog>
  )
}

function BrandBody() {
  return (
    <>
      <p>
        Proposed corporate website design system. The exact five brand colors are retained. The
        sample mark is a new concept, not an approved corporate logo.
      </p>
      <div className="my-4 grid grid-cols-5 gap-2 max-[520px]:grid-cols-3">
        {brandColors.map(([name, hex]) => (
          <div key={hex}>
            <span className="block h-[63px] rounded-md" style={{ backgroundColor: hex }} />
            <b className="mt-1 block text-[0.69rem] break-all">{name}</b>
            <small className="mt-1 block text-[0.69rem] break-all">{hex}</small>
          </div>
        ))}
      </div>
      <table className="my-5 w-full border-collapse text-[0.85rem]">
        <tbody>
          {brandRows.map(([label, value]) => (
            <tr key={label}>
              <th className="w-[29%] border-b border-line py-[9px] pr-3 text-left align-top font-bold">
                {label}
              </th>
              <td className="border-b border-line py-[9px] text-left text-[#52647c]">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-[15px] text-[0.78rem] text-[#52647c]">
        No live integrations, actual performance statistics, official contact details or client
        endorsements are asserted in this concept.
      </p>
    </>
  )
}

function ImpactBody({ onDiscuss }) {
  return (
    <>
      <p>
        The proposed impact ecosystem connects business purpose with opportunities for people and
        communities.
      </p>
      <ul className="list-disc pl-5 text-[0.94rem] text-[#53647b]">
        {impactPoints.map((point) => (
          <li key={point} className="my-[9px]">
            {point}
          </li>
        ))}
      </ul>
      <p className="mt-[15px] text-[0.78rem] text-[#52647c]">
        Illustrative proposed offering; commercial scope, regulatory eligibility and implementation
        status require confirmation.
      </p>
      <Button variant="dark" className="mt-2" onClick={() => onDiscuss('TDC Foundation / Transcend')}>
        Discuss this solution
        <Icon name="arrow" className="size-[18px] shrink-0" />
      </Button>
    </>
  )
}

function ProfileBody({ division, history, onDiscuss, onBack }) {
  return (
    <>
      {history.length ? (
        <TextLink icon={false} className="mb-4" onClick={onBack}>
          ← Back to previous profile
        </TextLink>
      ) : null}
      <p className="text-[0.74rem] font-bold tracking-[0.07em] uppercase">{division.cat}</p>
      <p>{division.desc}</p>
      {division.extra.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <h4 className="mt-[18px] mb-1.5 text-[0.92rem] font-bold">Proposed services & capabilities</h4>
      <ul className="list-disc pl-5 text-[0.94rem] text-[#53647b]">
        {division.items.map((item) => (
          <li key={item} className="my-[9px]">
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-[17px] text-[0.75rem]">
        Based on previously proposed TDCI business divisions. Proposed service concept. Availability,
        implementation scope, licensing and commercial readiness are subject to confirmation.
      </p>
      <Button variant="dark" className="mt-2" onClick={() => onDiscuss(division.title)}>
        Discuss this business line
        <Icon name="arrow" className="size-[18px] shrink-0" />
      </Button>
    </>
  )
}
