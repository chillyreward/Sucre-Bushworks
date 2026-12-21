import Link from "next/link";
import { cn } from "@/lib/utils";

export function FilterPills({
  label,
  items,
  active,
}: {
  label: string;
  items: { label: string; href: string; active: boolean }[];
  active?: string;
}) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2.5">
      {items.map((it) => (
        <Link
          key={it.label}
          href={it.href}
          aria-current={it.active ? "true" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center rounded-full border px-5 text-[15px] font-semibold transition-colors",
            it.active
              ? "border-jungle-green bg-jungle-green text-surface-light"
              : "border-jungle-green/25 bg-white text-jungle-green hover:border-jungle-green hover:bg-jungle-green/5"
          )}
        >
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
