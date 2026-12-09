import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-[8px] border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-colors duration-150 motion-reduce:transition-none outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-ink",
        outline:
          "border-2 border-ink bg-surface-white text-ink hover:bg-mint-wash",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-border",
        ghost:
          "text-ink hover:bg-secondary",
        destructive:
          "bg-danger text-white hover:bg-ink focus-visible:ring-danger/30",
        turmeric:
          "bg-accent-turmeric text-ink hover:bg-ink hover:text-white",
        inverted:
          "bg-surface-white text-ink hover:bg-secondary",
        "outline-on-dark":
          "border-canvas-cream bg-transparent text-canvas-cream hover:bg-white/10",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "min-h-11 px-5 py-2 gap-2 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        xs: "h-7 gap-1 px-3 text-xs",
        sm: "min-h-9 gap-1.5 px-4 text-sm",
        lg: "min-h-12 gap-2 px-7 text-base",
        icon: "size-11",
        "icon-xs": "size-7",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
