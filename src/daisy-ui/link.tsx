import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const linkVariants = cva("link", {
  variants: {
    variant: {
      hover: "link-hover",
    },
    color: {
      neutral: "link-neutral",
      primary: "link-primary",
      secondary: "link-secondary",
      accent: "link-accent",
      info: "link-info",
      success: "link-success",
      warning: "link-warning",
      error: "link-error",
    },
  },
});

function Link({
  className,
  variant,
  color,
  ...props
}: Omit<React.ComponentProps<"a">, "color"> &
  VariantProps<typeof linkVariants>) {
  return (
    <a
      data-slot="link"
      className={cn(linkVariants({ variant, color }), className)}
      {...props}
    />
  );
}

export { Link, linkVariants };
