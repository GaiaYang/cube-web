import { cn } from "cn";

function Navbar({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav data-slot="navbar" className={cn("navbar", className)} {...props} />
  );
}

function NavbarStart({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navbar-start"
      className={cn("navbar-start", className)}
      {...props}
    />
  );
}

function NavbarCenter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navbar-center"
      className={cn("navbar-center", className)}
      {...props}
    />
  );
}

function NavbarEnd({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navbar-end"
      className={cn("navbar-end", className)}
      {...props}
    />
  );
}

export { Navbar, NavbarCenter, NavbarEnd, NavbarStart };
