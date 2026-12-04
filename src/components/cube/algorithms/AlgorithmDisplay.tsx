import { cn } from "cn";

export interface AlgorithmDisplayProps {
  /** 轉動公式 */
  algorithm?: string;
  /** 預設顯示文字 */
  placeholder?: string;
  className?: string;
}

/** 公式顯示 */
export default function AlgorithmDisplay({
  algorithm,
  placeholder,
  className,
}: AlgorithmDisplayProps) {
  return (
    <code
      className={cn(
        "not-prose inline-flex w-fit max-w-full min-h-10 items-center",
        "rounded-box bg-base-200 px-3 py-2",
        "font-mono text-sm leading-normal text-base-content",
        "wrap-break-word whitespace-pre-wrap",
        className,
      )}
    >
      {algorithm || placeholder || "\u00A0"}
    </code>
  );
}
