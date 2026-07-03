export default function SectionHeading({
  eyebrow,
  title,
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  tone?: "dark" | "light"; // text colour for dark vs light section backgrounds
}) {
  const eyebrowClass = tone === "light" ? "text-amberlt" : "text-teal";
  const titleClass = tone === "light" ? "text-cream" : "text-graphite";
  return (
    <div className="text-center">
      {eyebrow ? (
        <p
          className={`mb-4 text-xs font-semibold uppercase tracking-[0.35em] ${eyebrowClass}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`text-3xl sm:text-4xl md:text-5xl ${titleClass}`}>{title}</h2>
      <div className="deco-rule mt-6" aria-hidden="true">
        <span className="deco-diamond" />
      </div>
    </div>
  );
}
