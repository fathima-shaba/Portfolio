interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  className = "mb-12",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-3">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
        {title}
      </h2>
      <div className="w-12 h-1 bg-cyan-500 mt-5" />
    </div>
  );
}
