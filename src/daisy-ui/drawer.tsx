import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const drawerVariants = cva("drawer", {
  variants: {
    placement: {
      end: "drawer-end",
    },
    open: {
      true: "drawer-open",
    },
  },
});

function Drawer({
  className,
  placement,
  open,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof drawerVariants>) {
  return (
    <div
      data-slot="drawer"
      className={cn(drawerVariants({ placement, open }), className)}
      {...props}
    />
  );
}

function DrawerToggle({
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <input
      data-slot="drawer-toggle"
      type="checkbox"
      className={cn("drawer-toggle", className)}
      {...props}
    />
  );
}

function DrawerContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-content"
      className={cn("drawer-content", className)}
      {...props}
    />
  );
}

function DrawerSide({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-side"
      className={cn("drawer-side", className)}
      {...props}
    />
  );
}

function DrawerOverlay({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="drawer-overlay"
      className={cn("drawer-overlay", className)}
      {...props}
    />
  );
}

export {
  Drawer,
  DrawerContent,
  DrawerOverlay,
  DrawerSide,
  DrawerToggle,
  drawerVariants,
};
