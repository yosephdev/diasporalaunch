"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LinkButton } from "./Button";
import { Container } from "./Container";
import { navLinks } from "@/lib/site-config";

export function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-launch-black/5 bg-horizon-cream/85 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="DiasporaLaunch home" className="shrink-0">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-launch-black/80 hover:text-launch-black transition"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <LinkButton href="/contact" variant="gold" className="px-4 py-2">
            Book a strategy call
          </LinkButton>
        </div>
        <button
          aria-label="Toggle menu"
          className="md:hidden p-2"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>
      {open && (
        <div className="md:hidden border-t border-launch-black/5 bg-horizon-cream">
          <Container className="py-4 flex flex-col gap-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-base font-medium text-launch-black"
              >
                {l.label}
              </Link>
            ))}
            <LinkButton href="/contact" variant="gold" className="mt-2 self-start">
              Book a strategy call
            </LinkButton>
          </Container>
        </div>
      )}
    </header>
  );
}
