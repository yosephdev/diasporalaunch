type Persona = {
  name: string;
  location: string;
  role: string;
  goal: string;
  pain: string;
  color: string;
};

export function PersonaCard({ p }: { p: Persona }) {
  return (
    <div className="card flex flex-col">
      <div className={`h-1.5 w-12 rounded-full bg-${p.color}`} />
      <h3 className="display text-h3 mt-4">{p.name}</h3>
      <p className="text-stone-gray text-sm mt-1">{p.location} · {p.role}</p>
      <div className="mt-5 space-y-3 text-sm">
        <div>
          <span className="block text-xs uppercase tracking-[0.18em] text-stone-gray font-semibold">Goal</span>
          <p className="mt-1 text-launch-black/85">{p.goal}</p>
        </div>
        <div>
          <span className="block text-xs uppercase tracking-[0.18em] text-stone-gray font-semibold">Pain</span>
          <p className="mt-1 text-launch-black/85">{p.pain}</p>
        </div>
      </div>
    </div>
  );
}
