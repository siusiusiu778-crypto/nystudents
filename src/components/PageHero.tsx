export default function PageHero({
  title,
  subtitle,
  white,
  center,
  mobilePlain,
}: {
  title: string;
  subtitle?: string;
  white?: boolean;
  center?: boolean;
  /** 手机端：纯白底，标题和下面内容靠得更近 */
  mobilePlain?: boolean;
}) {
  return (
    <section
      className={`${white ? "bg-[var(--surface-white)]" : "bg-brand-soft"} ${mobilePlain ? "max-md:bg-white" : ""}`}
    >
      <div
        className={`mx-auto max-w-6xl px-4 py-12 sm:py-16 ${center ? "text-center" : ""} ${mobilePlain ? "max-md:pt-8 max-md:pb-2" : ""}`}
      >
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        {subtitle && (
          <p
            className={`mt-3 max-w-2xl text-lg ${center ? "mx-auto" : ""} text-ink-soft`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
