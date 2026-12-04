import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const joinVariants = cva("join", {
  variants: {
    direction: {
      horizontal: "join-horizontal",
      vertical: "join-vertical",
    },
  },
});

function Join({
  className,
  direction,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof joinVariants>) {
  return (
    <div
      data-slot="join"
      className={cn(joinVariants({ direction }), className)}
      {...props}
    />
  );
}

export { Join, joinVariants };
