import { useParams } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";

const blogContent = {
  "building-trusted-ai-systems": {
    title: "Building Trusted, Compliant, and Future-Ready AI Systems",
    image: "/blog/blog1-ai-trust-governance.png",
    date: "May 20, 2026",
    paragraphs: [
      "AI adoption is accelerating across industries, but so are concerns around responsible use, data privacy, model reliability, and regulatory compliance.",
      "Enterprises need more than powerful models. They need trusted AI systems that combine governance, security, and measurable business outcomes.",
      "AI trust platforms help organizations move from experimentation to structured, compliant, and scalable enterprise adoption.",
    ],
  },
  "neurava-core-ai-trust-platform": {
    title: "Neurava by Data8X: The Core AI Trust Platform",
    image: "/blog/blog2-neurava-core-ai-platform.png",
    date: "May 10, 2026",
    paragraphs: [
      "Neurava is Data8X’s core AI trust platform, designed to bring guardrails, security, hallucination detection, automated prompt engineering, intelligent project management, and AI trust certificates into enterprise AI adoption.",
      "As enterprises scale AI, they need a trust layer that validates outputs, governs usage, and supports safer decision-making.",
      "Neurava helps organizations operationalize AI trust, governance, and autonomous development as part of a secure enterprise platform.",
    ],
  },
  "dpdp-security-by-design": {
    title: "DPDP Compliance and Security by Design for Enterprise AI",
    image: "/blog/blog3-security-by-design.png",
    date: "May 1, 2026",
    paragraphs: [
      "AI and digital platforms must be designed with privacy, compliance, and security from the beginning.",
      "DPDP compliance requires consent-driven processing, purpose limitation, user rights, data security safeguards, breach notification, and grievance workflows.",
      "Security by design means encrypted infrastructure, role-based access control, zero-trust principles, and continuous monitoring across enterprise systems.",
    ],
  },
};

export default function BlogDetailPage() {
  const { id } = useParams();
  const blog = blogContent[id] || blogContent["building-trusted-ai-systems"];

  return (
    <main className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeader eyebrow="Blog" title={blog.title} />

      <div className="mt-6 flex items-center gap-4">
        <img
          src="/logo/data8x-icon-white.png"
          alt="Data8X"
          className="h-12 w-12 rounded-full border border-white/10 bg-slate-900 p-2"
        />
        <div className="text-sm text-slate-400">
          <p className="font-medium text-white">Data8X Team</p>
          <p>{blog.date} • 5 min read</p>
        </div>
      </div>

      <img
        src={blog.image}
        alt={blog.title}
        className="mt-8 rounded-3xl border border-white/10"
      />

      <div className="mt-10 space-y-6 text-base leading-8 text-slate-300">
        {blog.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </main>
  );
}