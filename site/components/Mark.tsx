import { SITE_NAME } from "@/lib/site";

/** The lab's mark on an ink surface. The drawing is copied from the main site, which owns it. */
const FRAME = "M29 9.5H9.5V22.5H29A6.5 6.5 0 0 1 22.5 29H9.5A6.5 6.5 0 0 1 3 22.5V9.5A6.5 6.5 0 0 1 9.5 3H22.5A6.5 6.5 0 0 1 29 9.5Z";
const BLOCK = "M22.5 11.5H29V20.5H22.5Z";

export function Mark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <path d={FRAME} fill="#F1F4F5" />
      <path d={BLOCK} fill="#F2CB3D" />
    </svg>
  );
}

/** The mark and the site's name, with its last word set lighter. */
export function Wordmark() {
  const words = SITE_NAME.split(" ");
  return (
    <>
      <Mark size={30} />
      {words.slice(0, -1).join(" ")} <span className="qualifier">{words.at(-1)}</span>
    </>
  );
}
