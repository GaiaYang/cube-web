import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const swapVariants = cva("swap", {
  variants: {
    variant: {
      rotate: "swap-rotate",
      flip: "swap-flip",
    },
    active: {
      true: "swap-active",
    },
  },
});

function Swap({
  className,
  variant,
  active,
  ...props
}: React.ComponentProps<"label"> & VariantProps<typeof swapVariants>) {
  return (
    <label
      data-slot="swap"
      className={cn(swapVariants({ variant, active }), className)}
      {...props}
    />
  );
}

function SwapOn({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="swap-on" className={cn("swap-on", className)} {...props} />
  );
}

function SwapOff({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="swap-off"
      className={cn("swap-off", className)}
      {...props}
    />
  );
}

export { Swap, SwapOff, SwapOn, swapVariants };
