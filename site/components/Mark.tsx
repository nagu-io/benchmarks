import { SITE_NAME } from "@/lib/site";

/** The lab's mark: three lines that meet at one dot. The drawing is copied from the main site, which owns it. */
const LINES = "M24.87 4.65A14.4 14.4 0 1 0 27.8 24.26L25.5 22.65A11.6 11.6 0 1 1 23.14 6.86ZM25.72 10.37A10.2 10.2 0 1 0 27.8 24.26L25.5 22.65A7.4 7.4 0 1 1 24 12.58ZM26.62 16.36A5.8 5.8 0 1 0 27.8 24.26L25.5 22.65A3 3 0 1 1 24.89 18.57Z";
const DOT = "M22.55 23.46A4.1 4.1 0 1 1 30.75 23.46A4.1 4.1 0 1 1 22.55 23.46Z";

export function Mark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <path d={LINES} fill="#1C2329" />
      <path d={DOT} fill="#D9A400" />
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
