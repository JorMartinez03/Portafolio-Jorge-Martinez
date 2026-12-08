function SectionLabel({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-lagoon-300">
      <span className="h-px w-8 bg-lagoon-500/70" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export default SectionLabel;
