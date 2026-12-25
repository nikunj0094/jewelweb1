'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { mailtoLink } from '@/lib/site'

type Status = 'idle' | 'error' | 'sent'

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setStatus('error')
      return
    }
    const body = `Please add ${value} to the list for letters from the Shree Radhe Krishna Gems and Jewels workshop.`
    window.location.href = mailtoLink('Letters from the workshop — subscribe', body)
    setStatus('sent')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5" noValidate>
      <div className="flex items-stretch gap-3">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          aria-invalid={status === 'error'}
          aria-describedby="newsletter-note"
          className="h-11 w-full min-w-0 border-b border-paper/30 bg-transparent px-0 text-[15px] text-paper placeholder:text-paper/40 transition-colors focus-visible:border-paper focus-visible:outline-none"
        />
        <button
          type="submit"
          className="group inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 bg-paper px-5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-oxblood hover:text-paper focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          Subscribe
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </button>
      </div>
      <p id="newsletter-note" aria-live="polite" className="mt-3 min-h-5 text-xs leading-relaxed text-paper/60">
        {status === 'error' && 'Please enter a valid email address.'}
        {status === 'sent' && 'Your mail app is opening — send the message and we will add you to the list.'}
      </p>
    </form>
  )
}
