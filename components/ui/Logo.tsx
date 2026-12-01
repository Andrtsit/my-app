import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="my.app — home"
      className={cn(
        "group inline-flex items-center gap-2.5 text-ink transition-opacity hover:opacity-80",
        className
      )}
    >
      <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-3.5"
          fill="currentColor"
        >
          <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1" />
          <rect
            x="9"
            y="1.5"
            width="5.5"
            height="5.5"
            rx="1"
            opacity="0.55"
          />
          <rect
            x="1.5"
            y="9"
            width="5.5"
            height="5.5"
            rx="1"
            opacity="0.55"
          />
          <rect x="9" y="9" width="5.5" height="5.5" rx="1" />
        </svg>
      </span>
      <span className="text-[15px] font-semibold tracking-[-0.02em]">
        my.app
      </span>
    </Link>
  );
}
