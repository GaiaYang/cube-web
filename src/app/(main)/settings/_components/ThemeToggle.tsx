"use client";
import { useTheme } from "@wrksz/themes/client";
import { cn } from "cn";
import { RotateCcwIcon } from "lucide-react";

import ThemeIcon from "@/components/ThemeIcon";
import { Button, buttonVariants } from "@/daisy-ui/button";
import {
  Card,
  CardActions,
  CardBody,
  CardTitle,
} from "@/daisy-ui/card";
import { Fieldset, FieldsetLegend } from "@/daisy-ui/fieldset";
import { Join } from "@/daisy-ui/join";
import { options, type OptionType } from "@/data/options/theme";
import useMounted from "@/hooks/useMounted";

export default function ThemeToggle() {
  const mounted = useMounted();
  const { theme, setTheme } = useTheme();
  const isDisabled = !mounted;

  function _renderButton({ id, value, label }: OptionType) {
    return (
      <label
        key={id}
        className={cn(
          buttonVariants({ joinItem: true, disabled: isDisabled }),
          "has-checked:btn-primary",
        )}
      >
        <input
          type="radio"
          name="theme"
          disabled={isDisabled}
          checked={theme === value}
          onChange={() => {
            setTheme(value);
          }}
          className="sr-only"
        />
        <ThemeIcon theme={value} className="size-6" />
        {label}
      </label>
    );
  }

  return (
    <Card>
      <CardBody>
        <CardTitle>基本設定</CardTitle>
        <Fieldset>
          <FieldsetLegend>網站主題色</FieldsetLegend>
          <Join className="join-vertical sm:join-horizontal">
            {options.map(_renderButton)}
          </Join>
        </Fieldset>
        <CardActions className="mt-6">
          <Button
            disabled={isDisabled}
            onClick={() => {
              setTheme("system");
            }}
            variant="soft"
            color="error"
          >
            <RotateCcwIcon />
            重設主題
          </Button>
        </CardActions>
      </CardBody>
    </Card>
  );
}
