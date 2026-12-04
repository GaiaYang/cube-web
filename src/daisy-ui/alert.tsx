import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const alertVariants = cva("alert", {
  variants: {
    variant: {
      outline: "alert-outline",
      dash: "alert-dash",
      soft: "alert-soft",
    },
    color: {
      info: "alert-info",
      success: "alert-success",
      warning: "alert-warning",
      error: "alert-error",
    },
    direction: {
      vertical: "alert-vertical",
      horizontal: "alert-horizontal",
    },
  },
});

function Alert({
  className,
  variant,
  color,
  direction,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant, color, direction }), className)}
      {...props}
    />
  );
}

export { Alert, alertVariants };
