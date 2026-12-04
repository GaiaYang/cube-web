import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const stepsVariants = cva("steps", {
  variants: {
    direction: {
      vertical: "steps-vertical",
      horizontal: "steps-horizontal",
    },
  },
});

const stepVariants = cva("step", {
  variants: {
    color: {
      neutral: "step-neutral",
      primary: "step-primary",
      secondary: "step-secondary",
      accent: "step-accent",
      info: "step-info",
      success: "step-success",
      warning: "step-warning",
      error: "step-error",
    },
  },
});

function Steps({
  className,
  direction,
  ...props
}: React.ComponentProps<"ul"> & VariantProps<typeof stepsVariants>) {
  return (
    <ul
      data-slot="steps"
      className={cn(stepsVariants({ direction }), className)}
      {...props}
    />
  );
}

function Step({
  className,
  color,
  ...props
}: Omit<React.ComponentProps<"li">, "color"> &
  VariantProps<typeof stepVariants>) {
  return (
    <li
      data-slot="step"
      className={cn(stepVariants({ color }), className)}
      {...props}
    />
  );
}

export { Step, Steps, stepsVariants, stepVariants };
