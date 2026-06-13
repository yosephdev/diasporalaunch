// REPLACE: components/NewsletterForm.tsx with this file's contents.
//   mv NewsletterForm.patch.tsx components/NewsletterForm.tsx
//
// Why a patch file: this writing session lost access to the components/
// directory, so the new file is staged at the repo root for you to move.

"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  theme?: "light" | "dark";
  source?: string; // forwarded to Beehiiv as utm_campaign
};

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({ theme = "light", source = "website" }: Props) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState(""); // bots fill this
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, honeypot, source }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong.");
        return;
      }
      setStatus("success");
      setMessage("You're in. Check your inbox.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Try again.");
    }
  }

  const dark = theme === "dark";
  return (
    <div className="w-full max-w-md">
      <form
        onSubmit={handleSubmit}
        className={cn(
          "flex items-center gap-2 rounded-brand p-1 border",
          dark
            ? "border-horizon-cream/15 bg-launch-black"
            : "border-launch-black/10 bg-white"
        )}
      >
        {/* honeypot — visually hidden, off-screen */}
        <label
          aria-hidden="true"
          className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        >
          Don&apos;t fill this
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading" || status === "success"}
          className={cn(
            "flex-1 bg-transparent px-4 py-2 text-sm placeholder:opacity-60 focus:outline-none disabled:opacity-60",
            dark ? "text-horizon-cream" : "text-launch-black"
          )}
        />
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="rounded-[12px] bg-diaspora-gold px-3 py-2 text-launch-black hover:brightness-95 disabled:opacity-70"
          aria-label="Subscribe"
        >
          {status === "loading" ? (
            <Loader2 size={16} className="animate-spin" />
          ) : status === "success" ? (
            "✓ Joined"
          ) : (
            <ArrowRight size={16} />
          )}
        </button>
      </form>
      {message && (
        <p
          className={cn(
            "mt-2 text-xs",
            status === "success"
              ? dark
                ? "text-diaspora-gold"
                : "text-continental-green"
              : status === "error"
              ? "text-sankofa-red"
              : "text-stone-gray"
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
