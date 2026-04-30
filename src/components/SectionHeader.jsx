export default function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-white">
        {title}
      </h2>

      {text && (
        <p className="mt-6 text-base leading-8 text-slate-300">
          {text}
        </p>
      )}
    </div>
  );
}