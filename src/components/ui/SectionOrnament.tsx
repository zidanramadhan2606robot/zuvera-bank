export function MobileSectionHeading({
  eyebrow,
  title,
}: {
  eyebrow?: string
  title: string
}) {
  return (
    <div className="text-center md:text-left">
      {eyebrow && (
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-1.5 font-display text-3xl font-semibold text-espresso md:text-[34px]">
        {title}
      </h2>
      <div className="mt-3 flex items-center justify-center gap-2.5 md:hidden">
        <span className="h-px w-10 bg-gold/50" />
        <span className="ornament-diamond" />
        <span className="h-px w-10 bg-gold/50" />
      </div>
    </div>
  )
}
