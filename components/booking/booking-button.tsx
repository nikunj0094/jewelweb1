'use client'

import type { ReactNode } from 'react'
import { useBooking } from '@/components/booking/booking-provider'

type BookingButtonProps = {
  children: ReactNode
  className?: string
  piece?: string
}

export function BookingButton({ children, className, piece }: BookingButtonProps) {
  const { openBooking } = useBooking()
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => openBooking(piece)}>
      {children}
    </button>
  )
}
