import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const tableVariants = cva("table", {
  variants: {
    zebra: {
      true: "table-zebra",
    },
    pinRows: {
      true: "table-pin-rows",
    },
    pinCols: {
      true: "table-pin-cols",
    },
    size: {
      xs: "table-xs",
      sm: "table-sm",
      md: "table-md",
      lg: "table-lg",
      xl: "table-xl",
    },
  },
});

function Table({
  className,
  zebra,
  pinRows,
  pinCols,
  size,
  ...props
}: Omit<React.ComponentProps<"table">, "size"> &
  VariantProps<typeof tableVariants>) {
  return (
    <table
      data-slot="table"
      className={cn(
        tableVariants({ zebra, pinRows, pinCols, size }),
        className,
      )}
      {...props}
    />
  );
}

export { Table, tableVariants };
