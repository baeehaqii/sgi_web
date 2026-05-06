type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
};

export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-primary ${className}`}
    >
      <span className="h-px w-8 bg-primary/60" aria-hidden />
      {children}
    </span>
  );
}
