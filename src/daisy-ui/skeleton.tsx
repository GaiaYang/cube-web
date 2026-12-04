import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const skeletonVariants = cva("skeleton", {
  variants: {
    text: {
      true: "skeleton-text",
    },
  },
});

function Skeleton({
  className,
  text,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof skeletonVariants>) {
  return (
    <div
      data-slot="skeleton"
      className={cn(skeletonVariants({ text }), className)}
      {...props}
    />
  );
}

/** 骨架 class（用於非 `div` 元素，如 `svg`） */
function skeletonClassName(
  enabled = true,
  props: VariantProps<typeof skeletonVariants> = {},
) {
  return enabled ? skeletonVariants(props) : undefined;
}

export { Skeleton, skeletonClassName, skeletonVariants };
