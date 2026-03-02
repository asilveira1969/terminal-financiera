type SectionProps = {
  title: string;
  sourceNote?: string;
  children: React.ReactNode;
};

export function Section({ title, sourceNote, children }: SectionProps) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 space-y-1">
        <h2 className="text-base font-semibold tracking-tight text-zinc-950 sm:text-lg">
          {title}
        </h2>
        {sourceNote ? (
          <p className="text-xs leading-5 text-zinc-500">{sourceNote}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
