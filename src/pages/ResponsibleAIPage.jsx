import SectionHeader from "../components/SectionHeader";

export default function ResponsibleAIPage() {
  const pillars = [
    "Model governance",
    "Risk assessment",
    "Privacy and compliance",
    "Security controls",
    "Human oversight",
    "Operational monitoring",
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        eyebrow="Responsible AI"
        title="Trust cannot be an afterthought."
        text="DATA8X embeds governance, security, monitoring, and accountability into the AI lifecycle so enterprises can move faster with stronger control."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((pillar) => (
          <div
            key={pillar}
            className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5 text-slate-100"
          >
            {pillar}
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8">
        <h3 className="text-2xl font-semibold text-white">
          Built for enterprise confidence
        </h3>
        <p className="mt-4 text-base leading-8 text-slate-300">
          Responsible AI is not just a policy statement. It requires real
          processes, governance controls, and operational discipline. DATA8X
          helps organizations design AI programs that are both innovative and
          trusted.
        </p>
      </div>
    </main>
  );
}