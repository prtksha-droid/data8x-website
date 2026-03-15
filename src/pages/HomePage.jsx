import { ArrowRight, CheckCircle2, ShieldCheck, Database, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";

export default function HomePage() {
  const solutionCards = [
    [
      "Generative AI Strategy",
      "Identify high-value AI opportunities aligned to business outcomes and enterprise readiness.",
    ],
    [
      "Data Management",
      "Create strong data foundations that support analytics, automation, and AI at scale.",
    ],
    [
      "Data Governance",
      "Improve trust, lineage, stewardship, and control across the data ecosystem.",
    ],
    [
      "Responsible AI",
      "Embed transparency, accountability, and governance into the AI lifecycle.",
    ],
    [
      "AI TRiSM",
      "Manage AI trust, risk, security, and compliance for safer enterprise adoption.",
    ],
    [
      "Enterprise AI Enablement",
      "Move from isolated pilots to repeatable execution with structured operating models.",
    ],
  ];

  return (
    <main>
      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.22),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.18),transparent_28%)]" />

        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div className="relative z-10">
            <div className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
              Trusted Generative AI for Enterprise
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-white md:text-6xl">
              Accelerating data and AI initiatives with trusted generative AI.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              DATA8X helps enterprises unlock business value through Generative AI,
              data management, data governance, Responsible AI, and AI TRiSM.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 hover:opacity-90"
              >
                Book a Consultation <ArrowRight size={18} />
              </Link>

              <Link
                to="/solutions"
                className="rounded-2xl border border-white/15 px-6 py-3 font-medium text-white hover:bg-white/5"
              >
                Explore Solutions
              </Link>
            </div>
          </div>

          <div className="relative z-10">
            <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur sm:grid-cols-2">
              {[
                [Sparkles, "Generative AI", "Practical enterprise-focused GenAI solutions."],
                [Database, "Data Governance", "Stronger trust, control, and data quality."],
                [ShieldCheck, "Responsible AI", "Governance and accountability built in."],
                [CheckCircle2, "AI TRiSM", "Safer deployment through risk and security oversight."],
              ].map(([Icon, title, text]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"
                >
                  <Icon size={18} className="text-cyan-300" />
                  <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader
          eyebrow="Why DATA8X"
          title="Built on deep data roots. Focused on trusted AI outcomes."
          text="DATA8X is a generative AI technology company founded by key members of Zaloni. It combines enterprise data expertise, governance-led thinking, and modern AI execution to help organizations move beyond pilots and into scalable transformation."
        />
      </section>

      <section className="bg-white/[0.03] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Solutions"
            title="Solutions for trusted enterprise AI"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {solutionCards.map(([title, text]) => (
              <div
                key={title}
                className="rounded-3xl border border-white/10 bg-slate-900/70 p-6"
              >
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}