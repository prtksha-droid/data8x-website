import SectionHeader from "../components/SectionHeader";

export default function LearningPage() {
  const courses = [
    {
      title: "Generative AI for Enterprise Leaders",
      level: "Executive",
      duration: "1 day",
      text: "Understand how Gen AI can accelerate enterprise transformation, improve decision-making, and create measurable business value.",
    },
    {
      title: "Responsible AI and AI TRiSM",
      level: "Intermediate",
      duration: "2 days",
      text: "Learn practical frameworks for AI governance, trust, risk, security, compliance, and responsible deployment.",
    },
    {
      title: "Data Governance Fundamentals",
      level: "Foundation",
      duration: "2 days",
      text: "Build a strong understanding of data quality, stewardship, lineage, policy management, and governance operations.",
    },
    {
      title: "Prompt Engineering for Business Teams",
      level: "Foundation",
      duration: "1 day",
      text: "Learn how to create effective prompts for enterprise use cases while reducing risk and improving output quality.",
    },
    {
      title: "AI Use Case Discovery Workshop",
      level: "Workshop",
      duration: "1 day",
      text: "Identify, prioritize, and shape practical AI use cases aligned to business goals and organizational readiness.",
    },
    {
      title: "DPDP Compliance for Digital Platforms",
      level: "Intermediate",
      duration: "2 days",
      text: "Understand consent, purpose limitation, data rights, breach response, and compliance expectations for digital platforms.",
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader
        eyebrow="Learning"
        title="Courses for enterprise data, AI, and governance teams"
        text="DATA8X learning programs help organizations build practical capability across Generative AI, Responsible AI, data governance, and compliance."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <div
            key={course.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur transition hover:bg-slate-900/80"
          >
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                {course.level}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                {course.duration}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
              {course.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              {course.text}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}