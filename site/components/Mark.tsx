import { SITE_NAME } from "@/lib/site";

/** The lab's mark: a C and a full stop. The drawing is copied from the main site, which owns it. */
const LETTER = "M40.6 17.9 A20 20 0 1 0 40.6 46.1";

export function Mark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <path d={LETTER} fill="none" stroke="#1C2329" strokeWidth="10" />
      <circle cx="54" cy="50" r="7" fill="#1D5FA6" />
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
