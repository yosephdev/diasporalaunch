import { cn } from "@/lib/utils";

type Props = { className?: string; markOnly?: boolean; light?: boolean };

export function Logo({ className, markOnly = false, light = false }: Props) {
  const fg = light ? "#FAF6EF" : "#0E0E10";
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LaunchMark className="h-7 w-7" />
      {!markOnly && (
        <span className="display text-[1.05rem] font-bold tracking-tight" style={{ color: fg }}>
          DiasporaLaunch
        </span>
      )}
    </span>
  );
}

export function LaunchMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="40" height="40" rx="9" fill="#0E0E10" />
      {/* "D" body */}
      <path
        d="M11 9 H21 a10 10 0 0 1 10 10 v2 a10 10 0 0 1 -10 10 H11 V9 Z"
        fill="none"
        stroke="#F4B400"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Upward launch arrow inside the D */}
      <path
        d="M20 26 L20 14 M15.5 18.5 L20 14 L24.5 18.5"
        fill="none"
        stroke="#F4B400"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
