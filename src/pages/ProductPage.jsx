import SectionHeader from "../components/SectionHeader";
import { Link } from "react-router-dom";

export default function ProductPage() {
  const features = [
    {
      title: "Customer Retention Impact",
      text: "DataSense improves customer engagement through better data visibility and decisioning.",
      kpi: "90% customer retention post implementation",
    },
    {
      title: "Operational Cost Efficiency",
      text: "Reduce inefficiencies by enabling governed, high-quality data usage.",
      kpi: "20% reduction in operational costs",
    },
    {
      title: "Faster Decision Making",
      text: "Enable business users with real-time data insights and governance.",
      kpi: "Up to 40% faster insights delivery",
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        eyebrow="Product"
        title="DataSense Product Suite"
        text="DataSense helps enterprises make data more discoverable, governed, trusted, and ready for AI adoption across various industries."
      />

      {/* Feature Cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {features.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur hover:bg-slate-900/80 transition p-6"
          >
            <p className="mb-3 text-xs text-cyan-300 font-medium">
              {item.kpi}
            </p>
            <h3 className="text-xl font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {/* Testimonial */}
      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/70 p-8">
        <p className="text-sm text-cyan-300">Insurance Industry Client</p>

        <p className="mt-4 text-xl text-white leading-8">
          “DataSense helped us significantly improve data visibility and governance,
          leading to faster decision-making and measurable cost reductions.”
        </p>

        <p className="mt-4 text-sm text-slate-400">
          (Replace with real client testimonial before launch)
        </p>
      </div>
      {/* Neurava Section */}
{/* Neurava Section */}
<section className="mt-16 rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur p-8">
  <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-center">

    <div>
      <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
        AI Trust Platform
      </p>

      <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-white">
        Neurava
      </h2>

      <p className="mt-5 text-base leading-8 text-slate-300">
        Neurava is Data8X’s core AI platform designed to enable trusted,
        governed, and compliant AI adoption across enterprises.
      </p>

      <ul className="mt-6 space-y-2 text-sm text-slate-300">
        <li>• AI guardrails and governance</li>
        <li>• Hallucination detection and validation</li>
        <li>• DPDP compliance and security</li>
        <li>• Automated prompt engineering</li>
        <li>• Intelligent project and workflow management</li>
      </ul>

      <Link
        to="/product/neurava"
        className="inline-flex items-center gap-2 mt-6 rounded-2xl border border-white/15 px-5 py-3 text-sm text-white hover:bg-white/10 transition"
      >
        Explore Neurava →
      </Link>
    </div>

    <div className="rounded-3xl border border-white/10 bg-black/30 p-6 text-center text-slate-400">
      AI Trust • Governance • Compliance
    </div>

  </div>
</section>
        
    </main>
  );
}