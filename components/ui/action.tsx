import { cva } from 'class-variance-authority'

export const actionStyles = cva(
  'group inline-flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 outline-none select-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        solid: 'h-12 px-7 bg-ink text-paper hover:bg-oxblood hover:text-paper',
        line: 'h-12 px-7 border border-line text-current hover:border-ink hover:bg-ink hover:text-paper',
        text: 'border-b border-line pb-1 text-current hover:border-current',
      },
    },
    defaultVariants: {
      variant: 'solid',
    },
  },
)
