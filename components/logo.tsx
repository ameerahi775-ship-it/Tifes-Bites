import Link from "next/link"
import { cn } from "@/lib/utils"

export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="Tifes Bites home"
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_8px_24px_-8px_var(--primary)] transition-transform duration-300 group-hover:-rotate-6">
        <span className="font-serif text-lg font-bold">T</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-lg font-bold tracking-tight">Tifes Bites</span>
        <span className="text-[10px] font-medium tracking-[0.22em] text-muted-foreground uppercase">
          Sweetness in every bite
        </span>
      </span>
    </Link>
  )
}
