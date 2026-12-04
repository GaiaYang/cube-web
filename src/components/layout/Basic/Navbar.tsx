import { cn } from "cn";
import { MenuIcon } from "lucide-react";

import { buttonVariants } from "@/daisy-ui/button";
import {
  Navbar as DaisyNavbar,
  NavbarEnd,
  NavbarStart,
} from "@/daisy-ui/navbar";

import { drawerToggleId } from "./config";
import LogoButton from "./LogoButton";
import ThemeToggleButton from "./ThemeButton";
import type { CommonProps } from "./types";

export type NavbarProps = CommonProps;

export default function Navbar({ responsive }: NavbarProps) {
  return (
    <DaisyNavbar>
      <NavbarStart>
        <label
          htmlFor={drawerToggleId}
          className={cn(
            buttonVariants({ variant: "ghost", shape: "circle" }),
            responsive && "lg:hidden",
          )}
        >
          <MenuIcon className="size-6" />
          <span className="sr-only">開啟菜單</span>
        </label>
        <LogoButton className={cn(responsive && "lg:hidden")} />
      </NavbarStart>
      <NavbarEnd>
        <ThemeToggleButton />
      </NavbarEnd>
    </DaisyNavbar>
  );
}
