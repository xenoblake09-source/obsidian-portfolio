const ITEMS = [
  "Immersive Interfaces",
  "3D & WebGL",
  "Motion Design",
  "Creative Code",
  "UI / UX Design",
  "Cinematic Storytelling",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {ITEMS.map((item, i) => (
        <span key={item} className="flex items-center">
          <span
            className={`whitespace-nowrap px-8 font-display text-xl font-medium uppercase tracking-wide sm:text-2xl ${
              i % 2 === 1 ? "text-stroke-faint" : "text-white/85"
            }`}
          >
            {item}
          </span>
          <span className="h-2 w-2 rotate-45 bg-electric" />
        </span>
      ))}
    </div>
  );
}

/** Infinite editorial ticker between hero and work sections. */
export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] bg-abyss/60 py-6" aria-label="Disciplines">
      <div className="animate-marquee flex w-max">
        <Row />
        <Row />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-void to-transparent" />
    </div>
  );
}
