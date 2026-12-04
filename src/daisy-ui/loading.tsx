import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const loadingVariants = cva("loading", {
  variants: {
    variant: {
      spinner: "loading-spinner",
      dots: "loading-dots",
      ring: "loading-ring",
      ball: "loading-ball",
      bars: "loading-bars",
      infinity: "loading-infinity",
    },
    size: {
      xs: "loading-xs",
      sm: "loading-sm",
      md: "loading-md",
      lg: "loading-lg",
      xl: "loading-xl",
    },
  },
  defaultVariants: {
    variant: "spinner",
  },
});

function Loading({
  className,
  variant = "spinner",
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof loadingVariants>) {
  return (
    <span
      data-slot="loading"
      className={cn(loadingVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Loading, loadingVariants };
