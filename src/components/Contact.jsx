import { useRef, useState } from 'react'
import { interests } from '../data/content'
import { Icon } from './Icons'
import { Button, Eyebrow, Quote, Section, Wrap } from './ui'

const fieldClass =
  'min-h-[45px] w-full rounded-md border border-[#cbd8e8] bg-white px-3 py-[11px] text-[0.88rem] text-navy'

export function Contact({ interest, onInterest }) {
  const [draft, setDraft] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const draftRef = useRef(null)
  const choices = interests.includes(interest) ? interests : [interest, ...interests]

  function onSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const company = data.get('company') || 'Not specified'
    setDraft(
      `Subject: TDCI partnership inquiry — ${data.get('interest')}\n\nHello TDCI,\n\n${data.get('message')}\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nOrganization: ${company}\nInterest: ${data.get('interest')}`,
    )
    setCopyStatus('')
  }

  async function copyDraft() {
    const text = draftRef.current?.textContent ?? draft
    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus('Copied to clipboard.')
    } catch {
      if (draftRef.current) {
        const range = document.createRange()
        range.selectNodeContents(draftRef.current)
        const selection = window.getSelection()
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setCopyStatus("Draft selected. Use your device's copy command.")
    }
  }

  return (
    <Section id="contact" className="contact bg-light">
      <Wrap className="grid grid-cols-[0.83fr_1.17fr] items-start gap-[70px] max-[1100px]:gap-9 max-[850px]:grid-cols-1 max-[850px]:gap-8">
        <div>
          <Eyebrow>Let's work together</Eyebrow>
          <h2 className="mt-[18px] mb-5">Turn your vision into shared success.</h2>
          <p className="max-w-[490px] text-[1.03rem]">
            Whether you're seeking organizational transformation, workforce support, enterprise
            intelligence or strategic partnerships, let's explore what we can build together.
          </p>
          <Quote>
            One shared vision.
            <br />
            Many meaningful contributions.
          </Quote>
          <p className="text-[0.83rem]">
            Philippines and international partnerships · Proposed corporate website
          </p>
        </div>
        <form
          className="rounded-[14px] border border-line bg-white p-[30px] shadow-[0_12px_36px_#0b2d5b07] max-[520px]:p-5"
          onSubmit={onSubmit}
        >
          <h3 className="mb-5 text-[1.4rem]">Start a conversation</h3>
          <div className="grid grid-cols-2 gap-[15px] max-[520px]:grid-cols-1">
            <label className="flex flex-col gap-1.5 text-[0.78rem] font-bold">
              Full name *
              <input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[0.78rem] font-bold">
              Work email *
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                required
                className={fieldClass}
              />
            </label>
            <label className="col-span-full flex flex-col gap-1.5 text-[0.78rem] font-bold max-[520px]:col-span-1">
              Organization
              <input
                id="company"
                name="company"
                autoComplete="organization"
                placeholder="Company or institution"
                className={fieldClass}
              />
            </label>
            <label className="col-span-full flex flex-col gap-1.5 text-[0.78rem] font-bold max-[520px]:col-span-1">
              I'm interested in
              <select
                id="interest"
                name="interest"
                value={interest}
                onChange={(event) => onInterest(event.target.value)}
                className={fieldClass}
              >
                {choices.map((choice) => (
                  <option key={choice}>{choice}</option>
                ))}
              </select>
            </label>
            <label className="col-span-full flex flex-col gap-1.5 text-[0.78rem] font-bold max-[520px]:col-span-1">
              Tell us about your goals *
              <textarea
                id="message"
                name="message"
                placeholder="What would you like to achieve?"
                required
                className={`${fieldClass} min-h-[115px] resize-y`}
              />
            </label>
          </div>
          <Button type="submit" variant="dark" className="mt-[17px] w-full">
            Prepare inquiry
            <Icon name="arrow" className="size-[18px] shrink-0" />
          </Button>
          <p className="mt-2.5 text-[0.73rem] leading-normal text-[#596c83]">
            Prototype only: creates a message for your review and copying. It does not send or store
            your information.
          </p>
          {draft ? (
            <div className="mt-[18px] rounded-lg border border-line bg-ice p-3.5" aria-live="polite">
              <strong>Inquiry draft prepared</strong>
              <pre
                ref={draftRef}
                className="font-sans text-[0.86rem] whitespace-pre-wrap [overflow-wrap:anywhere]"
              >
                {draft}
              </pre>
              <Button type="button" variant="light" className="mt-2 w-full" onClick={copyDraft}>
                Copy inquiry
              </Button>
              <p className="mt-2.5 text-[0.73rem] leading-normal text-[#596c83]">{copyStatus}</p>
            </div>
          ) : null}
        </form>
      </Wrap>
    </Section>
  )
}
