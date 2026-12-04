export default function PageHero({
  title,
  lead,
}: {
  title: string;
  lead?: string;
}) {
  return (
    <section className="bg-brand text-white">
      <div className="wrap flex flex-col gap-4 py-14 sm:py-20">
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
          {title}
        </h1>
        {lead && (
          <p className="max-w-2xl text-lg leading-relaxed text-veil">{lead}</p>
        )}
      </div>
    </section>
  );
}
