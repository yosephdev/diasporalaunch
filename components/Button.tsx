import Link from "next/link";
import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "gold" | "outline";
type Common = { variant?: Variant; children: ReactNode; className?: string };

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  gold: "btn-gold",
  outline: "btn-outline",
};

export function Button({
  variant = "primary",
  children,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & Common) {
  return (
    <button className={cn(variantClass[variant], className)} {...rest}>
      {children}
    </button>
  );
}

export function LinkButton({
  variant = "primary",
  href,
  children,
  className,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & Common & { href: string }) {
  const external = href.startsWith("http") || href.startsWith("mailto");
  if (external) {
    return (
      <a href={href} className={cn(variantClass[variant], className)} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(variantClass[variant], className)}>
      {children}
    </Link>
  );
}
