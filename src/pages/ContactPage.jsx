import { useState } from "react";
import SectionHeader from "../components/SectionHeader";

const formEndpoint = "https://formspree.io/f/xgvakqrb";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    help: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "idle",
    message: "",
  });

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
        message: "Please fill in your name, work email, and message.",
      });
      return;
    }

    try {
      setStatus({
        type: "loading",
        message: "Sending your inquiry...",
      });

      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed");
      }

      setStatus({
        type: "success",
        message: "Thanks — your inquiry has been sent successfully.",
      });

      setFormData({
        name: "",
        email: "",
        company: "",
        help: "",
        message: "",
      });
    } catch {
      setStatus({
        type: "error",
        message: "The form could not be submitted right now.",
      });
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeader
        eyebrow="Contact"
        title="Ready to accelerate your data and AI journey?"
        text="Partner with DATA8X to shape a practical, governed, and enterprise-ready path to Generative AI value."
      />

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          type="text"
          placeholder="Your name"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
        />
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          placeholder="Work email"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
        />
        <input
          name="company"
          value={formData.company}
          onChange={handleChange}
          type="text"
          placeholder="Company"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
        />
        <input
          name="help"
          value={formData.help}
          onChange={handleChange}
          type="text"
          placeholder="How can DATA8X help?"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
        />
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          placeholder="Tell us about your priorities"
          className="sm:col-span-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
        />

        {status.type !== "idle" && (
          <div className="sm:col-span-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
            {status.message}
          </div>
        )}

        <div className="sm:col-span-2 flex flex-wrap gap-4 pt-2">
          <button
            type="submit"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950"
          >
            {status.type === "loading" ? "Sending..." : "Send Inquiry"}
          </button>

          <a
            href="mailto:hello@data8x.ai"
            className="rounded-2xl border border-white/15 px-6 py-3 font-medium text-white"
          >
            hello@data8x.ai
          </a>
        </div>
      </form>
    </main>
  );
}