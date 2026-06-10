import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", className }: Props) {
  const aligned = align === "center" ? "text-center mx-auto" : "";
  return (
    <div className={cn("max-w-3xl", aligned, className)}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={cn("display text-h2 mt-3", align === "center" && "mx-auto")}>{title}</h2>
      {intro && <p className="mt-4 text-lg text-launch-black/70">{intro}</p>}
    </div>
  );
}
