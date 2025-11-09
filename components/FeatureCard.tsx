type FeatureCardProps = {
  title: string;
  description: string;
  highlights: string[];
};

export function FeatureCard({ title, description, highlights }: FeatureCardProps) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40 backdrop-blur-md transition hover:border-primary-400/80 hover:bg-slate-900">
      <h3 className="text-lg font-semibold text-primary-200">{title}</h3>
      <p className="mt-2 text-sm text-slate-300">{description}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-200">
        {highlights.map((text) => (
          <li key={text} className="flex gap-2">
            <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
