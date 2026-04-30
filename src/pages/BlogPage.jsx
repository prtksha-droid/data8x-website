import SectionHeader from "../components/SectionHeader";
import { Link } from "react-router-dom";

export default function BlogPage() {
  const blogs = [
    {
      id: "building-trusted-ai-systems",
      title: "Building Trusted, Compliant, and Future-Ready AI Systems",
      date: "2026-05-20",
      image: "/blog/blog1-ai-trust-governance.png",
    },
    {
      id: "neurava-core-ai-trust-platform",
      title: "Neurava by Data8X: The Core AI Trust Platform",
      date: "2026-05-10",
      image: "/blog/blog2-neurava-core-ai-platform.png",
    },
    {
      id: "dpdp-security-by-design",
      title: "DPDP Compliance and Security by Design for Enterprise AI",
      date: "2026-05-01",
      image: "/blog/blog3-security-by-design.png",
    },
  ];

  const sortedBlogs = [...blogs].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <main className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader
        eyebrow="Blog"
        title="Insights on AI trust, governance, and enterprise transformation"
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {sortedBlogs.map((blog) => (
          <Link
            to={`/blog/${blog.id}`}
            key={blog.id}
            className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur transition hover:bg-slate-900/80"
          >
            <img src={blog.image} alt={blog.title} className="h-48 w-full object-cover" />
            <div className="p-6">
              <p className="text-sm text-cyan-300">
                {new Date(blog.date).toLocaleDateString()}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-white">
                {blog.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}