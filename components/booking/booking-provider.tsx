'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { BookingDialog } from '@/components/booking/booking-dialog'

type BookingContextValue = {
  openBooking: (piece?: string) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used inside BookingProvider')
  }
  return context
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [piece, setPiece] = useState<string | undefined>(undefined)

  const openBooking = useCallback((pieceName?: string) => {
    setPiece(pieceName)
    setOpen(true)
  }, [])

  const value = useMemo(() => ({ openBooking }), [openBooking])

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog open={open} onOpenChange={setOpen} piece={piece} />
    </BookingContext.Provider>
  )
}
