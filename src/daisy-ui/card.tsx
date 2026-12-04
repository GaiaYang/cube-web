import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const cardVariants = cva("card bg-base-100 dark:bg-base-200", {
  variants: {
    variant: {
      default: "shadow-sm",
      border: "card-border",
      dash: "card-dash",
    },
    size: {
      xs: "card-xs",
      sm: "card-sm",
      md: "card-md",
      lg: "card-lg",
      xl: "card-xl",
    },
    side: {
      true: "card-side",
    },
    imageFull: {
      true: "image-full",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

function Card({
  className,
  variant,
  size,
  side,
  imageFull,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return (
    <div
      data-slot="card"
      className={cn(
        cardVariants({ variant, size, side, imageFull }),
        className,
      )}
      {...props}
    />
  );
}

function CardBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-body"
      className={cn("card-body", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="card-title"
      className={cn("card-title", className)}
      {...props}
    />
  );
}

function CardActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-actions"
      className={cn("card-actions", className)}
      {...props}
    />
  );
}

function CardFigure({ className, ...props }: React.ComponentProps<"figure">) {
  return (
    <figure data-slot="card-figure" className={cn(className)} {...props} />
  );
}

export { Card, CardActions, CardBody, CardFigure, CardTitle, cardVariants };
