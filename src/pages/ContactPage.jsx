import { useState } from "react";
import SectionHeader from "../components/SectionHeader";

const formEndpoint = "https://formspree.io/f/xgvakqrb";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email, and message.",
      });
      return;
    }

    try {
      setStatus({ type: "loading", message: "Sending your inquiry..." });

      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          to: "info@data8x.com",
        }),
      });

      if (!response.ok) throw new Error();

      setStatus({
        type: "success",
        message: "Thanks — your inquiry has been submitted.",
      });

      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "The form could not be submitted right now. Please email info@data8x.com directly.",
      });
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeader
            eyebrow="Contact Us"
            title="Let’s discuss how DATA8X can help your enterprise."
            text="Tell us about your data, AI, product, or transformation priorities. Our team will get back to you."
          />

          <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
              Email
            </p>
            <a
              href="mailto:info@data8x.com"
              className="mt-3 block text-lg font-semibold text-white hover:text-cyan-300"
            >
              info@data8x.com
            </a>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Use the form for business inquiries, demos, product discussions,
              and partnership conversations.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur md:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Full name
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                placeholder="Your name"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Work email
              </label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                placeholder="you@company.com"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-slate-300">
                Company
              </label>
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                type="text"
                placeholder="Company name"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-slate-300">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                placeholder="Tell us what you would like to discuss"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
              />
            </div>

            {status.type !== "idle" && (
              <div className="sm:col-span-2 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-200">
                {status.message}
              </div>
            )}

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status.type === "loading"}
                className="w-full rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status.type === "loading" ? "Sending..." : "Submit Inquiry"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}