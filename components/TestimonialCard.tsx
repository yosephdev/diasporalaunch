import { Quote } from "lucide-react";

type Props = {
  quote: string;
  name: string;
  role: string;
  metric?: string;
};

export function TestimonialCard({ quote, name, role, metric }: Props) {
  return (
    <figure className="card flex flex-col h-full">
      <Quote className="text-diaspora-gold" size={26} />
      <blockquote className="serif mt-4 text-lg leading-relaxed text-launch-black/90">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        <div className="grid place-items-center h-10 w-10 rounded-full bg-launch-black text-diaspora-gold font-bold">
          {name[0]}
        </div>
        <div>
          <div className="display font-bold">{name}</div>
          <div className="text-xs text-stone-gray">{role}</div>
        </div>
        {metric && (
          <div className="ml-auto text-right">
            <div className="display font-bold text-continental-green">{metric}</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-stone-gray">milestone</div>
          </div>
        )}
      </figcaption>
    </figure>
  );
}
