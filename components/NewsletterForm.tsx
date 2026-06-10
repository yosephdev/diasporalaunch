"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function NewsletterForm({ theme = "light" }: { theme?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire to Beehiiv/ConvertKit endpoint via NEXT_PUBLIC_NEWSLETTER_FORM_ACTION
    if (email.includes("@")) setSubmitted(true);
  }

  const dark = theme === "dark";
  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex w-full max-w-md items-center gap-2 rounded-brand p-1 border",
        dark
          ? "border-horizon-cream/15 bg-launch-black"
          : "border-launch-black/10 bg-white"
      )}
    >
      <input
        type="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={cn(
          "flex-1 bg-transparent px-4 py-2 text-sm placeholder:opacity-60 focus:outline-none",
          dark ? "text-horizon-cream" : "text-launch-black"
        )}
      />
      <button
        type="submit"
        className="rounded-[12px] bg-diaspora-gold px-3 py-2 text-launch-black hover:brightness-95"
        aria-label="Subscribe"
      >
        {submitted ? "✓ Joined" : <ArrowRight size={16} />}
      </button>
    </form>
  );
}
