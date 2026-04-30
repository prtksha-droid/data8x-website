import SectionHeader from "../components/SectionHeader";

export default function AboutPage() {
  const focusAreas = [
    {
      title: "Gen AI Products & Literacy",
      text: "Helping enterprises understand, adopt, and scale Generative AI through product-led and literacy-focused programs.",
    },
    {
      title: "Gen AI Use Case Implementation",
      text: "Supporting organizations in building and deploying practical Gen AI use cases for digital transformation.",
    },
    {
      title: "Compliance and Responsible AI",
      text: "Embedding trust, governance, compliance, and responsible AI principles into enterprise AI adoption.",
    },
  ];

  const partners = [
    "Responsible AI Institute",
    "Google Cloud Partner",
  ];

  const customers = [
    "Hitachi",
    "Tsuyo",
    "Government of Tripura",
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader
        eyebrow="About DATA8X"
        title="Gen AI products, consulting, and literacy for enterprise transformation."
        text="DATA8X specializes in providing Gen AI products, consulting, and literacy to enterprises and organizations, enabling them to build and deploy use cases that accelerate digital transformation growth."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {focusAreas.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur p-6 hover:bg-slate-900/80 transition"
          >
            <h3 className="text-xl font-semibold tracking-tight text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-16">
        <SectionHeader
          eyebrow="Ecosystem"
          title="Partners and customers"
          text="DATA8X works with trusted ecosystem partners and enterprise customers to deliver measurable AI and data transformation outcomes."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur p-6">
            <h3 className="text-xl font-semibold text-white">Partners</h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
  { name: "Responsible AI Institute", logo: "/partners/rai.png" },
  { name: "Google Cloud", logo: "/partners/google-cloud.png" },
].map((partner) => (
  <div
    key={partner.name}
    className="flex h-24 items-center justify-center rounded-2xl border border-white/10 bg-white/95 p-4 hover:scale-105 transition"
  >
    <img
      src={partner.logo}
      alt={partner.name}
      className="max-h-10 max-w-[140px] object-contain"
    />
  </div>
))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur p-6">
            <h3 className="text-xl font-semibold text-white">Customers</h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
  { name: "Hitachi", logo: "/customers/hitachi.png" },
  { name: "Tsuyo", logo: "/customers/tsuyo.png" },
  { name: "Government of Tripura", logo: "/customers/tripura.png" },
].map((customer) => (
  <div
    key={customer.name}
    className="flex h-24 items-center justify-center rounded-2xl border border-white/10 bg-white/95 p-4 hover:scale-105 transition"
  >
    <img
      src={customer.logo}
      alt={customer.name}
      className="max-h-10 max-w-[140px] object-contain"
    />
  </div>
))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}