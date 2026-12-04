import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const selectVariants = cva("select", {
  variants: {
    variant: {
      ghost: "select-ghost",
    },
    color: {
      neutral: "select-neutral",
      primary: "select-primary",
      secondary: "select-secondary",
      accent: "select-accent",
      info: "select-info",
      success: "select-success",
      warning: "select-warning",
      error: "select-error",
    },
    size: {
      xs: "select-xs",
      sm: "select-sm",
      md: "select-md",
      lg: "select-lg",
      xl: "select-xl",
    },
    joinItem: {
      true: "join-item",
    },
  },
});

function Select({
  className,
  variant,
  color,
  size,
  joinItem,
  ...props
}: Omit<React.ComponentProps<"select">, "size"> &
  VariantProps<typeof selectVariants>) {
  return (
    <select
      data-slot="select"
      className={cn(
        selectVariants({ variant, color, size, joinItem }),
        className,
      )}
      {...props}
    />
  );
}

function SelectOption(props: React.ComponentProps<"option">) {
  return <option data-slot="select-option" {...props} />;
}

export { Select, SelectOption, selectVariants };
