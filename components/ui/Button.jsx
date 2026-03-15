import * as React from 'react'
import { tv } from 'tailwind-variants'
import { cn } from '@/lib/utils'

const buttonVariants = tv({
  base: 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  variants: {
    variant: {
      primary: 'bg-primary-green text-white shadow-card hover:-translate-y-0.5 hover:bg-primary-green/90',
      secondary: 'border border-primary-green bg-white text-primary-green hover:bg-light-green',
      ghost: 'bg-transparent text-dark-text hover:bg-white/70',
      danger: 'bg-error-red text-white hover:bg-error-red/90',
    },
    size: {
      default: 'px-4 py-2.5',
      sm: 'min-h-10 px-3 py-2',
      lg: 'min-h-12 px-6 py-3 text-base',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'default',
  },
})

const Button = React.forwardRef(({ className, variant, size, asChild = false, children, ...props }, ref) => {
  const mergedClassName = cn(buttonVariants({ variant, size, className }))
  if (asChild && React.Children.only(children)) {
    return React.cloneElement(children, {
      className: cn(mergedClassName, children.props?.className),
      ref: ref ?? children.ref,
    })
  }
  return <button className={mergedClassName} ref={ref} {...props}>{children}</button>
})
Button.displayName = 'Button'

export { Button, buttonVariants }
