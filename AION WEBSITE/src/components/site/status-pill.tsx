import { cn } from "@/lib/utils";
import { statusLabel, type Status } from "@/lib/content";

const styles: Record<Status, string> = {
  done: "border-success text-success",
  "in-progress": "border-brand text-brand",
  next: "border-border text-muted-foreground",
  planned: "border-border text-muted-foreground",
  later: "border-border text-muted-foreground",
};

export function StatusPill({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "label-mono inline-flex w-fit items-center rounded-full border px-2.5 py-1 text-[0.68rem] leading-none",
        styles[status],
        className,
      )}
    >
      {statusLabel[status]}
    </span>
  );
}
