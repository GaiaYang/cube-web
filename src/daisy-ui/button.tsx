import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva("btn", {
  variants: {
    variant: {
      outline: "btn-outline",
      dash: "btn-dash",
      soft: "btn-soft",
      ghost: "btn-ghost",
      link: "btn-link",
    },
    color: {
      neutral: "btn-neutral",
      primary: "btn-primary",
      secondary: "btn-secondary",
      accent: "btn-accent",
      info: "btn-info",
      success: "btn-success",
      warning: "btn-warning",
      error: "btn-error",
    },
    size: {
      xs: "btn-xs",
      sm: "btn-sm",
      md: "btn-md",
      lg: "btn-lg",
      xl: "btn-xl",
    },
    shape: {
      square: "btn-square",
      circle: "btn-circle",
    },
    wide: {
      true: "btn-wide",
    },
    block: {
      true: "btn-block",
    },
    active: {
      true: "btn-active",
    },
    disabled: {
      true: "btn-disabled",
    },
    joinItem: {
      true: "join-item",
    },
  },
});

function Button({
  className,
  variant,
  color,
  size,
  shape,
  wide,
  block,
  active,
  disabled,
  joinItem,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      disabled={disabled}
      className={cn(
        buttonVariants({
          variant,
          color,
          size,
          shape,
          wide,
          block,
          active,
          disabled,
          joinItem,
        }),
        className,
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };
