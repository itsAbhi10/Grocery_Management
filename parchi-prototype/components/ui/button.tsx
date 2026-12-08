import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-[#609E31] text-white hover:bg-[#31310F]",
        outline:
          "border-[#C7B3A2] bg-[#FFFFFF] text-[#31310F] hover:bg-[#DFD3B1]",
        secondary:
          "bg-[#DFD3B1] text-[#31310F] hover:bg-[#C7B3A2]",
        ghost:
          "hover:bg-[#DFD3B1] hover:text-[#31310F]",
        destructive:
          "bg-[#C74B13] text-white hover:bg-[#31310F] focus-visible:ring-[#C74B13]/30",
        turmeric:
          "bg-[#BFAE56] text-[#31310F] hover:bg-[#31310F] hover:text-white",
        inverted:
          "bg-[#FFFFFF] text-[#31310F] hover:bg-[#DFD3B1]",
        "outline-on-dark":
          "border-[#F1EEEA] bg-transparent text-[#F1EEEA] hover:bg-white/10",
        link: "text-[#609E31] underline-offset-4 hover:underline",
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
