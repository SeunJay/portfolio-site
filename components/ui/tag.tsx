import { cn } from "@/lib/utils";

export default function Tag({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 font-mono text-xs text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
