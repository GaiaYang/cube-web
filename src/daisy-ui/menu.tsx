import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const menuVariants = cva("menu", {
  variants: {
    direction: {
      vertical: "menu-vertical",
      horizontal: "menu-horizontal",
    },
    size: {
      xs: "menu-xs",
      sm: "menu-sm",
      md: "menu-md",
      lg: "menu-lg",
      xl: "menu-xl",
    },
  },
});

const menuItemVariants = cva("", {
  variants: {
    disabled: {
      true: "menu-disabled",
    },
    active: {
      true: "menu-active",
    },
    focused: {
      true: "menu-focus",
    },
  },
});

function Menu({
  className,
  direction,
  size,
  ...props
}: Omit<React.ComponentProps<"ul">, "size"> &
  VariantProps<typeof menuVariants>) {
  return (
    <ul
      data-slot="menu"
      className={cn(menuVariants({ direction, size }), className)}
      {...props}
    />
  );
}

function MenuTitle({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="menu-title"
      className={cn("menu-title", className)}
      {...props}
    />
  );
}

function MenuTitleHeading({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="menu-title"
      className={cn("menu-title", className)}
      {...props}
    />
  );
}

function MenuItem({
  className,
  disabled,
  active,
  focused,
  ...props
}: React.ComponentProps<"li"> & VariantProps<typeof menuItemVariants>) {
  return (
    <li
      data-slot="menu-item"
      className={cn(
        menuItemVariants({ disabled, active, focused }),
        className,
      )}
      {...props}
    />
  );
}

/** 選單項目狀態 class（用於 `<a>`／Next Link 等非 `MenuItem` 元素） */
function menuStateClassName(props: VariantProps<typeof menuItemVariants> = {}) {
  return cn(menuItemVariants(props));
}

export {
  Menu,
  MenuItem,
  menuItemVariants,
  menuStateClassName,
  MenuTitle,
  MenuTitleHeading,
  menuVariants,
};
