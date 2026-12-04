import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const tabsVariants = cva("tabs", {
  variants: {
    variant: {
      box: "tabs-box",
      border: "tabs-border",
      lift: "tabs-lift",
    },
    size: {
      xs: "tabs-xs",
      sm: "tabs-sm",
      md: "tabs-md",
      lg: "tabs-lg",
      xl: "tabs-xl",
    },
    placement: {
      top: "tabs-top",
      bottom: "tabs-bottom",
    },
  },
});

const tabVariants = cva("tab", {
  variants: {
    active: {
      true: "tab-active",
    },
    disabled: {
      true: "tab-disabled",
    },
  },
});

function Tabs({
  className,
  variant,
  size,
  placement,
  role = "tablist",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof tabsVariants>) {
  return (
    <div
      data-slot="tabs"
      role={role}
      className={cn(tabsVariants({ variant, size, placement }), className)}
      {...props}
    />
  );
}

function Tab({
  className,
  active,
  disabled,
  type = "button",
  role = "tab",
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof tabVariants>) {
  return (
    <button
      data-slot="tab"
      type={type}
      role={role}
      disabled={disabled}
      className={cn(tabVariants({ active, disabled }), className)}
      {...props}
    />
  );
}

export { Tab, Tabs, tabsVariants, tabVariants };
