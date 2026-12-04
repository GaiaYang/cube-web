import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const inputVariants = cva("input", {
  variants: {
    variant: {
      ghost: "input-ghost",
    },
    color: {
      neutral: "input-neutral",
      primary: "input-primary",
      secondary: "input-secondary",
      accent: "input-accent",
      info: "input-info",
      success: "input-success",
      warning: "input-warning",
      error: "input-error",
    },
    size: {
      xs: "input-xs",
      sm: "input-sm",
      md: "input-md",
      lg: "input-lg",
      xl: "input-xl",
    },
    joinItem: {
      true: "join-item",
    },
  },
});

function Input({
  className,
  variant,
  color,
  size,
  joinItem,
  ...props
}: Omit<InputPrimitive.Props, "size"> & VariantProps<typeof inputVariants>) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(
        inputVariants({ variant, color, size, joinItem }),
        className,
      )}
      {...props}
    />
  );
}

export { Input, inputVariants };
