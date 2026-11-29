// Fixed animated aurora behind the page (Glass Aurora design, intensity = 1).
// Blob alpha scales by --au-a (globals.css): 1 in dark, boosted in light.
// The fourth blob renders in light mode only (display: none in dark).
const INTENSITY = 1;

const blobs = [
  {
    background:
      "radial-gradient(closest-side, oklch(0.6 0.16 262 / calc(0.55 * var(--au-a, 1))), transparent)",
    width: "70vw",
    height: "45vw",
    top: "-18vw",
    left: "-10vw",
    animation: "au1 34s ease-in-out infinite",
  },
  {
    background:
      "radial-gradient(closest-side, oklch(0.58 0.16 300 / calc(0.5 * var(--au-a, 1))), transparent)",
    width: "60vw",
    height: "40vw",
    top: "-8vw",
    left: "45vw",
    animation: "au2 40s ease-in-out infinite",
  },
  {
    background:
      "radial-gradient(closest-side, oklch(0.6 0.14 280 / calc(0.35 * var(--au-a, 1))), transparent)",
    width: "55vw",
    height: "35vw",
    top: "55vh",
    left: "20vw",
    animation: "au3 46s ease-in-out infinite",
  },
  {
    // Light only (.aurora-blob-light): fills the lower right, so glass cards
    // in the bottom half of the screen also have color behind them to blur
    background:
      "radial-gradient(closest-side, oklch(0.64 0.13 235 / calc(0.4 * var(--au-a, 1))), transparent)",
    width: "50vw",
    height: "36vw",
    top: "62vh",
    left: "55vw",
    animation: "au2 52s ease-in-out infinite reverse",
    light: true,
  },
];

export default function Aurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {blobs.map(({ light, ...style }) => (
        <div
          key={style.animation}
          className={light ? "aurora-blob aurora-blob-light" : "aurora-blob"}
          style={{ ...style, opacity: INTENSITY }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, transparent 40%, var(--vig) 100%)",
        }}
      />
    </div>
  );
}
