/** The Strict Owl mark on an ink surface. The drawing is copied from the main site, which owns it. */
const COLOURS = { face: "#F1F4F5", eye: "#F2CB3D", pupil: "#1C2329", beak: "#1C2329" } as const;

const PATHS: readonly { d: string; fill: keyof typeof COLOURS }[] = [
  { fill: "face", d: "M3 2L16 9L29 2V19A13 12.5 0 0 1 3 19Z" },
  { fill: "eye", d: "M4.8 9.5L15.2 14.8A5.2 5.2 0 0 1 4.8 14.8Z" },
  { fill: "eye", d: "M27.2 9.5L16.8 14.8A5.2 5.2 0 0 0 27.2 14.8Z" },
  { fill: "pupil", d: "M9 15.4A2.3 2.3 0 0 1 13.6 15.4A2.3 2.3 0 0 1 9 15.4Z" },
  { fill: "pupil", d: "M18.4 15.4A2.3 2.3 0 0 1 23 15.4A2.3 2.3 0 0 1 18.4 15.4Z" },
  { fill: "beak", d: "M16 17.5L18.2 20.5L16 26L13.8 20.5Z" },
];

export function Mark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      {PATHS.map((p) => (
        <path key={p.d} d={p.d} fill={COLOURS[p.fill]} />
      ))}
    </svg>
  );
}
