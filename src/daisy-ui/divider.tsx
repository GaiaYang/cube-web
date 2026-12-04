import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const dividerVariants = cva("divider", {
  variants: {
    direction: {
      horizontal: "divider-horizontal",
      vertical: "divider-vertical",
    },
    color: {
      neutral: "divider-neutral",
      primary: "divider-primary",
      secondary: "divider-secondary",
      accent: "divider-accent",
      info: "divider-info",
      success: "divider-success",
      warning: "divider-warning",
      error: "divider-error",
    },
    placement: {
      start: "divider-start",
      end: "divider-end",
    },
  },
});

function Divider({
  className,
  direction,
  color,
  placement,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof dividerVariants>) {
  return (
    <div
      data-slot="divider"
      className={cn(
        dividerVariants({ direction, color, placement }),
        className,
      )}
      {...props}
    />
  );
}

export { Divider, dividerVariants };
