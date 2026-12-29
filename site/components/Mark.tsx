import { SITE_NAME } from "@/lib/site";

/** The lab's mark: three lines that meet at one dot. The drawing is copied from the main site, which owns it. */
const LINES = "M6 12 C24 12 24 32 38 32 M6 32 H38 M6 52 C24 52 24 32 38 32";

export function Mark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <path d={LINES} fill="none" stroke="#1C2329" strokeWidth="6" />
      <circle cx="48" cy="32" r="11" fill="#1D5FA6" />
    </svg>
  );
}

/** The mark and the site's name, with its last word set lighter. */
export function Wordmark() {
  const words = SITE_NAME.split(" ");
  return (
    <>
      <Mark size={26} />
      {words.slice(0, -1).join(" ")} <span className="qualifier">{words.at(-1)}</span>
    </>
  );
}
