import { cn } from "cn";

function Label({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="label" className={cn("label", className)} {...props} />;
}

export { Label };
