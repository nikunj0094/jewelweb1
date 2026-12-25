'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { actionStyles } from '@/components/ui/action'
import { Dialog, DialogClose, DialogContent } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { collections, contact, mailtoLink, pieces, whatsappLink } from '@/lib/site'

type BookingDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  piece?: string
}

const emptyForm = { name: '', phone: '', day: '', interest: '', note: '' }

function formatDay(value: string) {
  if (!value) return ''
  const date = new Date(`${value}T12:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
}

export function BookingDialog({ open, onOpenChange, piece }: BookingDialogProps) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setForm({ ...emptyForm, interest: piece ?? '' })
      setError('')
    }
  }, [open, piece])

  function update(field: keyof typeof emptyForm, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }))
    if (error) setError('')
  }

  function buildMessage() {
    const lines = [
      'Hello Shree Radhe Krishna Gems and Jewels, I would like to book a private viewing.',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Preferred day: ${formatDay(form.day) || 'Any day that suits you'}`,
      `Interested in: ${form.interest || 'A general viewing'}`,
    ]
    if (form.note.trim()) {
      lines.push('', `Note: ${form.note.trim()}`)
    }
    return lines.join('\n')
  }

  function send(channel: 'whatsapp' | 'email') {
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please add your name and a phone number so we can confirm the time.')
      return
    }
    const message = buildMessage()
    if (channel === 'whatsapp') {
      window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = mailtoLink(`Private viewing request — ${form.interest || 'general'}`, message)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    send('whatsapp')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogClose
          className="absolute right-4 top-4 inline-flex size-9 items-center justify-center text-ink-soft transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-gold"
          aria-label="Close"
        >
          <X className="size-4" aria-hidden />
        </DialogClose>
        <div className="p-6 sm:p-8">
          <p className="eyebrow text-oxblood">Private viewing</p>
          <h2 className="mt-3 font-serif text-3xl tracking-[0.04em]">Book a viewing</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Tell us when suits you and what you would like to see. We will confirm the time by WhatsApp or email,
            and prepare a selection before you arrive.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 grid gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="booking-name">
                  Your name
                </label>
                <input
                  id="booking-name"
                  name="name"
                  autoComplete="name"
                  className="field"
                  placeholder="Leila Haddad"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  required
                />
              </div>
              <div>
                <label className="field-label" htmlFor="booking-phone">
                  Phone or WhatsApp
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="field"
                  placeholder="+971 50 000 0000"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  required
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="booking-day">
                  Preferred day
                </label>
                <input
                  id="booking-day"
                  name="day"
                  type="date"
                  className="field"
                  value={form.day}
                  onChange={(event) => update('day', event.target.value)}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="booking-interest">
                  Interested in
                </label>
                <select
                  id="booking-interest"
                  name="interest"
                  className="field"
                  value={form.interest}
                  onChange={(event) => update('interest', event.target.value)}
                >
                  <option value="">A general viewing</option>
                  {collections.map((collection) => (
                    <option key={collection.slug} value={`The ${collection.name} collection`}>
                      The {collection.name} collection
                    </option>
                  ))}
                  {pieces.map((item) => (
                    <option key={item.slug} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                  <option value="Bespoke commission">Bespoke commission</option>
                </select>
              </div>
            </div>
            <div>
              <label className="field-label" htmlFor="booking-note">
                Anything else (optional)
              </label>
              <textarea
                id="booking-note"
                name="note"
                rows={3}
                className="field resize-none"
                placeholder="Ring size, occasion, a time of day that suits you…"
                value={form.note}
                onChange={(event) => update('note', event.target.value)}
              />
            </div>

            {error ? (
              <p role="alert" className="text-sm text-oxblood">
                {error}
              </p>
            ) : null}

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <button type="submit" className={cn(actionStyles({ variant: 'solid' }), 'flex-1')}>
                Send on WhatsApp
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => send('email')}
                className={cn(actionStyles({ variant: 'line' }), 'flex-1')}
              >
                Send by email
              </button>
            </div>
            <p className="text-xs leading-relaxed text-ink-soft">
              This opens WhatsApp or your mail app with the request ready to send. Prefer to call?{' '}
              <a href={contact.phoneHref} className="text-ink underline underline-offset-4">
                {contact.phone}
              </a>
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
