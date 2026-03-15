import SectionHeader from "../components/SectionHeader";

export default function AboutPage() {
  const cards = [
    {
      title: "Enterprise Data Heritage",
      text: "DATA8X is built on deep experience in enterprise data management, governance, and transformation.",
    },
    {
      title: "Responsible by Design",
      text: "Trust, risk, transparency, and oversight are built into the way DATA8X approaches AI adoption.",
    },
    {
      title: "Execution Focus",
      text: "The goal is not isolated pilots. It is measurable enterprise impact through scalable AI execution.",
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        eyebrow="About"
        title="Enterprise data roots with a modern AI-first vision."
        text="DATA8X brings together deep expertise in data management, governance, and enterprise transformation with a practical Generative AI mindset."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <h3 className="text-xl font-semibold text-white">{card.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{card.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/60 p-8">
        <h3 className="text-2xl font-semibold text-white">Why DATA8X exists</h3>
        <p className="mt-4 text-base leading-8 text-slate-300">
          Enterprises need more than AI experimentation. They need trusted,
          governed, and scalable approaches that align with business goals.
          DATA8X helps bridge that gap by combining enterprise data discipline
          with modern AI execution.
        </p>
      </div>
    </main>
  );
}