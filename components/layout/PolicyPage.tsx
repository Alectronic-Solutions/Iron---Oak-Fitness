export type PolicySection = { title: string; body: string[] };

/** Shared layout for privacy, terms and cookies: question on the left, answer on the right. */
export function PolicyPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: PolicySection[];
}) {
  return (
    <div className="shell py-14 md:py-24">
      <h1 className="font-display text-5xl uppercase leading-none text-bone md:text-7xl">{title}</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone-muted">{intro}</p>
      <div className="mt-12 md:mt-16">
        {sections.map((s) => (
          <section
            key={s.title}
            className="grid gap-x-12 gap-y-3 border-t border-oak/50 py-7 md:grid-cols-[1fr_2fr]"
          >
            <h2 className="font-display text-2xl leading-tight text-bone">{s.title}</h2>
            <div className="max-w-2xl space-y-3 leading-relaxed text-bone-muted">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
