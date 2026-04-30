import { ArrowRight, CheckCircle2, ShieldCheck, Database, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";

export default function HomePage() {
  const solutionCards = [
  [
    "Learning and Development",
    "Enable teams with practical data, AI, and governance capability building."
  ],
  [
    "DataSense Product Suite",
    "Leverage a product-led approach for data intelligence, governance, and AI readiness."
  ],
  [
    "Enterprise Services",
    "Deliver customized data and AI solutions tailored to business needs across various industries."
  ],
];
  return (
    <main>
      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.22),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.18),transparent_28%)]" />

        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div className="relative z-10">
            <div className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
              Product Company
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-white md:text-6xl">
              Accelerate enterprise data and AI transformation with trusted products and services.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              DATA8X helps enterprises accelerate AI adoption through DataSense, data governance, responsible AI, and enterprise transformation services.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
                <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 hover:opacity-90"
                >
                    Get in touch <ArrowRight size={18} />
                </Link>

                <Link
                    to="/contact"
                    className="rounded-2xl border border-white/15 px-6 py-3 font-medium text-white hover:bg-white/10 transition"
                >
                    Book a demo
                </Link>
            </div>
          </div>

          <div className="relative z-10">
            <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur p-6 shadow-2xl backdrop-blur sm:grid-cols-2">
              {[
  [Sparkles, "DataSense", "Product suite for data intelligence, governance, and AI readiness."],
  [Database, "Neurava", "AI trust platform for guardrails, DPDP compliance, hallucination detection, and governance."],
  [ShieldCheck, "Responsible AI", "Governance and accountability built into enterprise AI adoption."],
  [CheckCircle2, "AI TRiSM", "Trust, risk, security, and monitoring for scalable AI systems."],
].map(([Icon, title, text])  => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur p-5 hover:bg-slate-900/80 transition"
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

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-28">
        <SectionHeader
          eyebrow="Why DATA8X"
          title="Built on deep data roots. Focused on trusted AI outcomes."
          text="DATA8X is a generative AI technology company founded by key members of Zaloni. It combines enterprise data expertise, governance-led thinking, and modern AI execution to help organizations move beyond pilots and into scalable transformation."
        />
      </section>

      <section className="bg-white/[0.03] px-6 py-24 md:py-28">
  <div className="mx-auto max-w-7xl">

    <SectionHeader
      eyebrow="Services"
      title="Enterprise services for trusted data and AI transformation"
    />

    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {solutionCards.map(([title, text]) => (
        <div
          key={title}
          className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur p-6 hover:bg-slate-900/80 transition"
        >
          <h3 className="text-xl font-semibold tracking-tight text-white">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
        </div>
      ))}
    </div>

  </div>
</section>
<section className="mx-auto max-w-7xl px-6 py-24 md:py-28">
  <SectionHeader
    eyebrow="Why choose DATA8X"
    title="Built for enterprise teams that need speed, trust, and measurable AI outcomes."
    text="DATA8X combines product thinking, enterprise data expertise, and responsible AI practices to help organizations accelerate transformation without losing control."
  />

  <div className="mt-10 grid gap-6 md:grid-cols-3">
    {[
      {
        title: "Product-led approach",
        text: "DataSense brings structure, visibility, and repeatability to enterprise data and AI initiatives.",
      },
      {
        title: "Governance-first mindset",
        text: "Trust, risk, privacy, and responsible AI are embedded into the transformation journey.",
      },
      {
        title: "Enterprise-ready execution",
        text: "Services are designed to support real adoption across teams and various industries.",
      },
    ].map((item) => (
      <div
        key={item.title}
        className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur p-6 hover:bg-slate-900/80 transition"
      >
        <h3 className="text-xl font-semibold tracking-tight text-white">{item.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
      </div>
    ))}
  </div>
</section>

<section className="bg-white/[0.02] px-6 py-24 md:py-28">
  <div className="mx-auto max-w-7xl">
    <SectionHeader
      eyebrow="Our Team"
      title="Experienced leadership with deep enterprise data expertise"
      text="DATA8X is driven by professionals with strong backgrounds in enterprise data, governance, and transformation."
    />

    <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
      {[
  {
    name: "Anirban Sharma",
    role: "Chief Executive Officer and Founder",
    text: "Previously Founder and CEO of Zaloni. 30+ years of experience in technology and startups.",
    img: "/team/anirban.jpg",
  },
  {
    name: "Pratiksha Bhattacharyya",
    role: "Chief Product Officer and Founder",
    text: "Chief architect, AI researcher and developer with strong experience in enterprise AI and product development.",
    img: "/team/pratiksha.jpg",
  },
  {
    name: "Prakash Sharma",
    role: "IT Consultant — Security, Compliance and IT",
    text: "Expert in security, compliance, and enterprise IT strategy with experience in building high-impact partnerships.",
    img: "/team/prakash.jpg",
  },
].map((member) => (
        <div
          key={member.name}
          className="flex flex-col items-center text-center"
        >
          <img
            src={member.img}
            alt={member.name}
            className="h-32 w-32 rounded-full object-cover border border-white/10"
          />

          <h3 className="mt-4 text-lg font-semibold text-white">
            {member.name}
          </h3>

          <p className="text-sm text-slate-400">{member.role}</p>
        </div>
      ))}
    </div>
  </div>
</section>
    </main>
  );
}