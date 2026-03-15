import SectionHeader from "../components/SectionHeader";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeader eyebrow="Legal" title="Terms of Use" />

      <div className="mt-8 space-y-6 text-sm leading-7 text-slate-300">
        <p>
          The content on this website is provided for general informational
          purposes only and does not constitute professional, legal, regulatory,
          or technical advice.
        </p>

        <p>
          You agree not to misuse this website, attempt unauthorized access,
          interfere with site operations, or submit false, unlawful, or harmful
          information.
        </p>

        <p>
          All website content, branding, text, and materials are owned by or
          licensed to DATA8X unless otherwise stated.
        </p>
      </div>
    </main>
  );
}