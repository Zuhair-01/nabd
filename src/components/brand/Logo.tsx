import { cn } from "@/lib/cn";

/**
 * NABD | نبض lockup.
 * The pulse notch through the A is the one ownable detail — it is never dropped
 * from the primary lockup (docs/BRAND.md §2). It is drawn in em units so it
 * tracks the type size at any scale.
 */
export function Logo({
  className,
  tone = "light",
  showArabic = true,
  size = 24,
}: {
  className?: string;
  /** light = dark ink on light bg · dark = light ink on navy */
  tone?: "light" | "dark";
  showArabic?: boolean;
  /** font-size in px of the wordmark */
  size?: number;
}) {
  const ink = tone === "dark" ? "text-white" : "text-primary";
  const rule = tone === "dark" ? "bg-secondary" : "bg-border-strong";
  const ar = tone === "dark" ? "text-secondary" : "text-primary";

  return (
    <span
      className={cn("inline-flex items-center gap-2 select-none", className)}
      aria-label="NABD"
      style={{ fontSize: size }}
    >
      <span className={cn("font-bold tracking-[-0.03em] leading-none", ink)}>
        N
        <span className="relative inline-block">
          A
          {/* pulse notch, sitting on the A's apex */}
          <svg
            viewBox="0 0 24 8"
            fill="none"
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2"
            style={{ width: "0.62em", top: "0.06em" }}
          >
            <path
              d="M1 5 h5 l2.5 -4 l3 7 l2.5 -3 H23"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        BD
      </span>
      {showArabic && (
        <>
          <span
            className={cn("inline-block w-px self-stretch", rule)}
            style={{ marginBlock: "0.12em" }}
            aria-hidden="true"
          />
          <span lang="ar" className={cn("font-semibold leading-none", ar)}>
            نبض
          </span>
        </>
      )}
    </span>
  );
}

/** Square app mark — the wordmark's pulse, compressed. Simplifies below 20px. */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  const small = size < 20;
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-[0.28em] bg-primary text-secondary shrink-0",
        className
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" style={{ width: size * 0.7, height: size * 0.7 }}>
        <path
          d={
            small
              ? "M3 12 h5 l2 -5 l3 10 l2 -5 h6"
              : "M2 12 h3.5 l1.6 -3 l1.8 6 l2.2 -9 l2.4 12 l2 -6 l1.5 0 H22"
          }
          stroke="currentColor"
          strokeWidth={small ? 2.4 : 1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
