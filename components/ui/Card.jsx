import * as React from 'react'
import { cn } from '@/lib/utils'

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('rounded-lg border border-white/70 bg-white/90 text-dark-text shadow-card backdrop-blur', className)}
    {...props}
  />
))
Card.displayName = 'Card'

export { Card }
