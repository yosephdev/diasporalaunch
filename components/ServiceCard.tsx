import Link from "next/link";
import { ArrowUpRight, Hammer, ShoppingBag, TrendingUp, Cpu, Compass, Rocket } from "lucide-react";
import type { Service } from "@/lib/services";

const iconMap = { Hammer, ShoppingBag, TrendingUp, Cpu, Compass, Rocket } as const;

export function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Hammer;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card group flex h-full flex-col hover:-translate-y-0.5 hover:shadow-[0_12px_36px_-12px_rgba(14,14,16,0.18)]"
    >
      <div className="flex items-center justify-between">
        <div className="grid place-items-center h-11 w-11 rounded-[12px] bg-launch-black text-diaspora-gold">
          <Icon size={20} />
        </div>
        <ArrowUpRight size={18} className="text-launch-black/40 transition group-hover:text-launch-black" />
      </div>
      <h3 className="display text-h3 mt-5">{service.title}</h3>
      <p className="mt-2 text-launch-black/70">{service.tagline}</p>
      <div className="mt-6 flex items-center justify-between border-t border-mist pt-4 text-sm">
        <span className="text-stone-gray">{service.bestFor.split(",")[0]}</span>
        <span className="display font-bold">{service.priceUSD}</span>
      </div>
    </Link>
  );
}
