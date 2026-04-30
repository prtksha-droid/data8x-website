import SectionHeader from "../components/SectionHeader";

export default function SolutionsPage() {
  const items = [
    {
      title: "Generative AI Strategy",
      text: "Define practical AI opportunities aligned to business priorities, risk posture, and organizational readiness.",
    },
    {
      title: "Data Management",
      text: "Build stronger data foundations to support analytics, automation, and scalable AI adoption.",
    },
    {
      title: "Data Governance",
      text: "Improve trust, lineage, stewardship, and policy control across the enterprise data ecosystem.",
    },
    {
      title: "Responsible AI",
      text: "Embed governance, transparency, accountability, and oversight into AI solution design and rollout.",
    },
    {
      title: "AI TRiSM",
      text: "Address trust, risk, security, and compliance to support safer enterprise AI adoption.",
    },
    {
      title: "Enterprise AI Enablement",
      text: "Move from isolated pilots to repeatable execution through structured operating models and governance.",
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        eyebrow="Services"
        title="Enterprise services for trusted data and AI transformation"
        text="From strategy to governance to scalable implementation, DATA8X supports a more trusted path to enterprise AI value."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
          </div>
        ))}
      </div>
    </main>
  );
}