import SectionHeader from "../components/SectionHeader";

export default function NeuravaPage() {
  const capabilities = [
    {
      title: "AI Guardrails",
      text: "Control AI behavior with governance rules, validation, and safe-use boundaries.",
    },
    {
      title: "Security with DPDP Compliance",
      text: "Support consent, purpose limitation, user rights, secure processing, and compliance workflows.",
    },
    {
      title: "Hallucination Detection",
      text: "Identify unsupported or unreliable AI responses before they create business risk.",
    },
    {
      title: "Automated Prompt Engineering",
      text: "Improve prompt quality and consistency for enterprise AI use cases.",
    },
    {
      title: "Intelligent Project Management",
      text: "Use AI to support execution, tracking, recommendations, and workflow intelligence.",
    },
    {
      title: "AI Trust Certificates",
      text: "Create trust signals around responsible, governed, and secure AI adoption.",
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader
        eyebrow="Product"
        title="Neurava by Data8X"
        text="Neurava is Data8X’s core AI trust platform, designed to help enterprises build secure, governed, compliant, and outcome-driven AI systems."
      />

      <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
          Core AI Platform
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
          AI Trust. Governance. Autonomous Development.
        </h2>

        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
          Neurava provides an AI intelligence and governance layer for enterprise
          platforms. It helps organizations move from AI experimentation to
          trusted, secure, and measurable AI adoption.
        </p>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {capabilities.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur transition hover:bg-slate-900/80"
          >
            <h3 className="text-xl font-semibold tracking-tight text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              {item.text}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-12 rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
          DPDP Compliance
        </p>

        <h2 className="mt-3 text-2xl font-semibold text-white">
          Built for trust and compliance
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-white">What enterprises need</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Consent-driven data processing</li>
              <li>• Clear purpose limitation</li>
              <li>• User rights management</li>
              <li>• Data security safeguards</li>
              <li>• Breach notification readiness</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white">How Neurava supports it</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Consent during onboarding</li>
              <li>• Purpose-tagged data architecture</li>
              <li>• Self-service user data controls</li>
              <li>• Secure encrypted infrastructure</li>
              <li>• Monitoring and grievance workflows</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}