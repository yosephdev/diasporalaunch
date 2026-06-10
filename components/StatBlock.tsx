type Stat = { value: string; label: string };

export function StatBlock({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((s) => (
        <div key={s.label} className="card text-center">
          <dt className="display text-h2 text-diaspora-gold">{s.value}</dt>
          <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-gray">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}
