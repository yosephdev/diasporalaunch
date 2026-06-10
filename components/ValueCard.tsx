import { Eye, Globe2, Hammer, Users, Cpu, Receipt } from "lucide-react";

const iconMap = { Eye, Globe2, Hammer, Users, Cpu, Receipt } as const;

export function ValueCard({ title, body, icon }: { title: string; body: string; icon: string }) {
  const Icon = iconMap[icon as keyof typeof iconMap] ?? Eye;
  return (
    <div className="card h-full">
      <div className="grid place-items-center h-11 w-11 rounded-[12px] bg-diaspora-gold/15 text-launch-black">
        <Icon size={20} />
      </div>
      <h3 className="display text-h3 mt-5">{title}</h3>
      <p className="mt-2 text-launch-black/70">{body}</p>
    </div>
  );
}
