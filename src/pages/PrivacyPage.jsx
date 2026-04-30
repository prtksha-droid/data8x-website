import SectionHeader from "../components/SectionHeader";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeader eyebrow="Legal" title="Privacy Policy" />

      <div className="mt-8 space-y-6 text-sm leading-7 text-slate-300">
        <p>
          DATA8X may collect contact information you choose to submit through
          this website, including your name, work email, company, and inquiry
          details.
        </p>
        <p>
          DATA8X does not sell personal information submitted through this
          website. Information may be processed through trusted service
          providers used for hosting, analytics, and contact form delivery.
        </p>
        <p>
          For privacy-related questions, contact{" "}
          <a className="text-cyan-300" href="mailto:info@data8x.com">
            info@data8x.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}